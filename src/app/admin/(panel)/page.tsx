import Link from 'next/link';
import { hasDb } from '@/lib/db';
import { applyBrandSeed } from '../actions';
import { RESOURCES, SETTINGS_FORMS } from '@/lib/resources';

export default async function Dash({ searchParams }: { searchParams: Promise<{ applied?: string }> }) {
  const applied = (await searchParams).applied;
  const blob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  return (
    <>
      <h1 className="serif">Panel</h1>
      {applied && <div className="box" style={{ borderColor: 'green' }}>Contenido del manual de marca aplicado ✓</div>}
      {!hasDb() && <div className="box" style={{ borderColor: 'crimson' }}>Falta conectar la base de datos (DATABASE_URL). Mientras tanto el sitio muestra contenido de ejemplo y no se puede guardar.</div>}
      {!blob && <div className="box">Para subir imágenes conecta Vercel Blob (BLOB_READ_WRITE_TOKEN). Puedes pegar URLs de imagen mientras tanto.</div>}
      {hasDb() && (
        <div className="box">
          <h3 className="serif">Contenido del manual de marca</h3>
          <p style={{ margin: '8px 0 12px' }}>Reemplaza los textos actuales por los del manual (titulares, servicios, experiencias, menú). Conserva las imágenes que ya subiste y los servicios o artículos que hayas creado. Los textos que hayas editado a mano de esos mismos campos se sobrescriben.</p>
          <form action={applyBrandSeed}><button className="bt">Aplicar contenido del manual</button></form>
        </div>
      )}
      <div className="box">
        <h3 className="serif">Editar contenido</h3><br />
        <p>{Object.entries(RESOURCES).map(([k, r]) => <Link key={k} className="bt ghost" style={{ marginRight: 8 }} href={`/admin/${k}`}>{r.title}</Link>)}</p><br />
        <p>{Object.entries(SETTINGS_FORMS).map(([k, s]) => <Link key={k} className="bt ghost" style={{ marginRight: 8, marginBottom: 8 }} href={`/admin/ajustes/${k}`}>{s.title}</Link>)}</p>
      </div>
    </>
  );
}
