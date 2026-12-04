'use client';
import { useState } from 'react';
export default function ContactForm() {
  const [st, setSt] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt('sending');
    const r = await fetch('/api/contact', { method: 'POST', body: new FormData(e.currentTarget) });
    setSt(r.ok ? 'ok' : 'err'); if (r.ok) e.currentTarget.reset();
  }
  if (st === 'ok') return <p className="serif" style={{ fontSize: '2rem' }}>Gracias. Te escribiremos pronto.</p>;
  return (
    <form onSubmit={submit} style={{ maxWidth: 560 }}>
      <label className="field"><span>Nombre</span><input name="name" required /></label>
      <label className="field"><span>Email</span><input name="email" type="email" required /></label>
      <label className="field"><span>Teléfono / WhatsApp</span><input name="phone" /></label>
      <label className="field"><span>Mensaje</span><textarea name="message" rows={4} required /></label>
      <input name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px' }} aria-hidden />
      <button className="btn solid" disabled={st === 'sending'}>{st === 'sending' ? 'Enviando…' : 'Enviar'}</button>
      {st === 'err' && <p style={{ color: 'crimson', marginTop: 12 }}>No se pudo enviar. Intenta de nuevo.</p>}
    </form>
  );
}
