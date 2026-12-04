'use client';
import { useActionState } from 'react';
import { login } from '../actions';

export default function Login() {
  const [st, act, pending] = useActionState(login, null as null | { error: string });
  return (
    <div style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', padding: 20 }}>
      <meta name="robots" content="noindex" />
      <form action={act} style={{ width: '100%', maxWidth: 360 }}>
        <div className="logo" style={{ marginBottom: 24 }}>ENALMA</div>
        <label className="field"><span>Contraseña del backoffice</span><input name="password" type="password" required autoFocus /></label>
        <button className="btn solid" disabled={pending}>{pending ? 'Entrando…' : 'Entrar'}</button>
        {st?.error && <p style={{ color: 'crimson', marginTop: 12 }}>{st.error}</p>}
      </form>
    </div>
  );
}
