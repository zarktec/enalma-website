'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { checkPassword, endSession, requireAdmin, startSession } from '@/lib/auth';
import { q } from '@/lib/db';
import { slugify } from '@/lib/content';
import { RESOURCES, SETTINGS_FORMS, type Field } from '@/lib/resources';

function parse(fields: Field[], f: FormData) {
  const out: Record<string, unknown> = {};
  for (const fl of fields) {
    const v = f.get(fl.name);
    if (fl.type === 'lines') out[fl.name] = String(v ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
    else if (fl.type === 'list') { try { out[fl.name] = JSON.parse(String(v || '[]')); } catch { out[fl.name] = []; } }
    else out[fl.name] = String(v ?? '').trim();
  }
  return out;
}
const bust = () => revalidatePath('/', 'layout');

export async function login(_: unknown, f: FormData) {
  if (!checkPassword(String(f.get('password') ?? ''))) return { error: 'Contraseña incorrecta' };
  await startSession();
  redirect('/admin');
}
export async function logout() { await endSession(); redirect('/admin/login'); }

export async function saveSetting(key: string, f: FormData) {
  await requireAdmin();
  const form = SETTINGS_FORMS[key];
  if (!form) throw new Error('Ajuste desconocido');
  await q(`INSERT INTO settings (key,value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value=$2`, [key, JSON.stringify(parse(form.fields, f))]);
  bust();
  redirect(`/admin/ajustes/${key}?ok=1`);
}

export async function saveItem(res: string, id: string, f: FormData) {
  await requireAdmin();
  const r = RESOURCES[res];
  if (!r) throw new Error('Recurso desconocido');
  const data = parse(r.fields, f);
  const title = String(data.title ?? '');
  const position = parseInt(String(f.get('_position') ?? '0'), 10) || 0;
  const published = f.get('_published') === 'on';
  const slugIn = slugify(String(f.get('_slug') || title));
  if (id === 'new') {
    let slug = slugIn;
    const taken = await q(`SELECT 1 FROM items WHERE type=$1 AND slug=$2`, [r.type, slug]);
    if (taken.length) slug += '-' + Date.now().toString(36).slice(-4);
    await q(`INSERT INTO items (type,slug,position,published,data) VALUES ($1,$2,$3,$4,$5)`, [r.type, slug, position, published, JSON.stringify(data)]);
  } else {
    await q(`UPDATE items SET slug=$2, position=$3, published=$4, data=$5 WHERE id=$1 AND type=$6`, [Number(id), slugIn, position, published, JSON.stringify(data), r.type]);
  }
  bust();
  redirect(`/admin/${res}`);
}

export async function deleteItem(res: string, id: number) {
  await requireAdmin();
  const r = RESOURCES[res];
  if (!r) return;
  await q(`DELETE FROM items WHERE id=$1 AND type=$2`, [id, r.type]);
  bust();
  redirect(`/admin/${res}`);
}

export async function deleteInquiry(id: number) {
  await requireAdmin();
  await q(`DELETE FROM inquiries WHERE id=$1`, [id]);
  revalidatePath('/admin/mensajes');
}
