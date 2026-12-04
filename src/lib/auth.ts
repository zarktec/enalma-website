import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'enalma_admin';
const TTL = 60 * 60 * 24 * 7; // 7 días

function secret() {
  return process.env.AUTH_SECRET || process.env.ADMIN_PASSWORD || '';
}
function sign(v: string) {
  return createHmac('sha256', secret()).update(v).digest('hex');
}
function safeEq(a: string, b: string) {
  const A = Buffer.from(a), B = Buffer.from(b);
  return A.length === B.length && timingSafeEqual(A, B);
}

export function checkPassword(pw: string) {
  const real = process.env.ADMIN_PASSWORD;
  return Boolean(real) && safeEq(pw, real!);
}

export async function startSession() {
  const exp = String(Math.floor(Date.now() / 1000) + TTL);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: TTL });
}
export async function endSession() {
  (await cookies()).delete(COOKIE);
}
export async function isAdmin() {
  if (!secret()) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split('.');
  return Boolean(exp && sig) && safeEq(sig, sign(exp)) && Number(exp) > Date.now() / 1000;
}
export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login');
}
