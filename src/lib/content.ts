import { hasDb, q } from './db';
import { ITEMS_SEED, SETTINGS_SEED } from './seed';

export type Item = { id: number; type: string; slug: string; position: number; published: boolean; data: Record<string, any> };
export type S = Record<string, any>;

export async function getSetting(key: string): Promise<S> {
  const base = SETTINGS_SEED[key] ?? {};
  if (!hasDb()) return base;
  try {
    const rows = await q<{ value: S }>(`SELECT value FROM settings WHERE key=$1`, [key]);
    return { ...base, ...(rows[0]?.value ?? {}) };
  } catch (e) {
    console.error('getSetting', e);
    return base;
  }
}

export async function getItems(type: string, opts: { all?: boolean } = {}): Promise<Item[]> {
  const fallback = (ITEMS_SEED[type] ?? []).map((s, i) => ({ id: -(i + 1), type, slug: s.slug, position: s.position, published: true, data: s.data }));
  if (!hasDb()) return sort(type, fallback);
  try {
    const rows = await q<Item>(
      `SELECT id, type, slug, position, published, data FROM items WHERE type=$1 ${opts.all ? '' : 'AND published'} ORDER BY position, id`,
      [type],
    );
    return sort(type, rows);
  } catch (e) {
    console.error('getItems', e);
    return sort(type, fallback);
  }
}

export async function getItem(type: string, slug: string): Promise<Item | null> {
  return (await getItems(type)).find((i) => i.slug === slug) ?? null;
}

export async function getItemById(id: number): Promise<Item | null> {
  const rows = await q<Item>(`SELECT id, type, slug, position, published, data FROM items WHERE id=$1`, [id]);
  return rows[0] ?? null;
}

function sort(type: string, list: Item[]) {
  if (type !== 'article') return list;
  return [...list].sort((a, b) => String(b.data.publishedAt ?? '').localeCompare(String(a.data.publishedAt ?? '')));
}

export function fmtDate(d?: string) {
  if (!d) return '';
  const date = new Date(d + 'T12:00:00');
  if (isNaN(+date)) return d;
  return date.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function slugify(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
}
