import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { logout } from '../actions';
import { hasDb } from '@/lib/db';
import { RESOURCES, SETTINGS_FORMS } from '@/lib/resources';

export const metadata = { title: 'Backoffice Enalma', robots: { index: false, follow: false } };
export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="adm">
      <aside>
        <Link href="/admin" className="logo serif">ENALMA · admin</Link>
        <h4>Contenido</h4>
        {Object.entries(RESOURCES).map(([k, r]) => <Link key={k} href={`/admin/${k}`}>{r.title}</Link>)}
        <Link href="/admin/mensajes">Mensajes</Link>
        <h4>Páginas y ajustes</h4>
        {Object.entries(SETTINGS_FORMS).map(([k, s]) => <Link key={k} href={`/admin/ajustes/${k}`}>{s.title}</Link>)}
        <h4>Sitio</h4>
        <a href="/" target="_blank">Ver sitio ↗</a>
        <form action={logout}><button>Salir</button></form>
      </aside>
      <main>
        {!hasDb() && (
          <div className="box" style={{ borderColor: 'crimson', background: '#fff3f3' }}>
            <b>Base de datos no conectada.</b> Estás viendo contenido de ejemplo, que no se puede editar ni guardar.
            Conecta Neon Postgres en Vercel → Storage y vuelve a desplegar.
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
