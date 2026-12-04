import { put } from '@vercel/blob';
import { isAdmin } from '@/lib/auth';

const OK = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: 'No autorizado' }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return Response.json({ error: 'Falta configurar Vercel Blob (BLOB_READ_WRITE_TOKEN)' }, { status: 503 });
  const file = (await req.formData()).get('file');
  if (!(file instanceof File) || !OK.includes(file.type)) return Response.json({ error: 'Archivo no válido' }, { status: 400 });
  if (file.size > 4_000_000) return Response.json({ error: 'Máximo 4 MB (comprime la imagen)' }, { status: 400 });
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const blob = await put(`enalma/${safe}`, file, { access: 'public', addRandomSuffix: true });
  return Response.json({ url: blob.url });
}
