import { neon } from '@neondatabase/serverless';
import { ITEMS_SEED, SETTINGS_SEED } from './seed';

let sqlClient: ReturnType<typeof neon> | null = null;
let ready: Promise<void> | null = null;

export function hasDb() {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

function client() {
  if (!sqlClient) sqlClient = neon((process.env.DATABASE_URL || process.env.POSTGRES_URL)!);
  return sqlClient;
}

/** Ejecuta SQL parametrizado (crea tablas y siembra contenido la primera vez). */
export async function q<T = Record<string, any>>(text: string, params: unknown[] = []): Promise<T[]> {
  if (!ready) ready = init().catch((e) => { ready = null; throw e; });
  await ready;
  return (await client().query(text, params)) as unknown as T[];
}

async function init() {
  const s = client();
  await s.query(`CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value jsonb NOT NULL DEFAULT '{}')`);
  await s.query(`CREATE TABLE IF NOT EXISTS items (
    id serial PRIMARY KEY, type text NOT NULL, slug text NOT NULL, position int NOT NULL DEFAULT 0,
    published boolean NOT NULL DEFAULT true, data jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now(),
    UNIQUE (type, slug))`);
  await s.query(`CREATE TABLE IF NOT EXISTS inquiries (
    id serial PRIMARY KEY, name text, email text, phone text, message text, created_at timestamptz NOT NULL DEFAULT now())`);
  // Siembra única
  const flag = (await s.query(`INSERT INTO settings (key, value) VALUES ('_seeded', '{}') ON CONFLICT DO NOTHING RETURNING key`)) as unknown[];
  if (flag.length) {
    for (const [k, v] of Object.entries(SETTINGS_SEED))
      await s.query(`INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [k, JSON.stringify(v)]);
    for (const [type, list] of Object.entries(ITEMS_SEED))
      for (const it of list)
        await s.query(`INSERT INTO items (type, slug, position, data) VALUES ($1,$2,$3,$4) ON CONFLICT DO NOTHING`, [type, it.slug, it.position, JSON.stringify(it.data)]);
  }
}
