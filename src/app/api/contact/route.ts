import { q, hasDb } from '@/lib/db';

export async function POST(req: Request) {
  const f = await req.formData();
  if (f.get('website')) return Response.json({ ok: true }); // honeypot
  const s = (k: string, n: number) => String(f.get(k) ?? '').slice(0, n).trim();
  const name = s('name', 120), email = s('email', 160), phone = s('phone', 60), message = s('message', 4000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) return Response.json({ ok: false }, { status: 400 });
  if (!hasDb()) return Response.json({ ok: false }, { status: 503 });
  await q(`INSERT INTO inquiries (name,email,phone,message) VALUES ($1,$2,$3,$4)`, [name, email, phone, message]);
  return Response.json({ ok: true });
}
