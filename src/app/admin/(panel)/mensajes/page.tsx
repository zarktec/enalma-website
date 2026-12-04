import { q, hasDb } from '@/lib/db';
import { deleteInquiry } from '../../actions';

export default async function Messages() {
  const rows = hasDb() ? await q<any>(`SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 200`) : [];
  return (
    <>
      <h1 className="serif">Mensajes</h1>
      {rows.length === 0 && <div className="box">Sin mensajes.</div>}
      {rows.map((m) => (
        <div className="box" key={m.id}>
          <b>{m.name}</b> · <a href={`mailto:${m.email}`}>{m.email}</a> {m.phone && <>· {m.phone}</>}
          <div style={{ color: '#888', fontSize: '.8rem' }}>{new Date(m.created_at).toLocaleString('es-CO')}</div>
          <p style={{ margin: '10px 0', whiteSpace: 'pre-wrap' }}>{m.message}</p>
          <form action={deleteInquiry.bind(null, m.id)}><button className="bt ghost">Eliminar</button></form>
        </div>
      ))}
    </>
  );
}
