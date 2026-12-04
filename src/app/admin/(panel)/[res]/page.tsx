import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getItems } from '@/lib/content';
import { RESOURCES } from '@/lib/resources';

export default async function List({ params }: { params: Promise<{ res: string }> }) {
  const { res } = await params;
  const r = RESOURCES[res];
  if (!r) notFound();
  const items = await getItems(r.type, { all: true });
  return (
    <>
      <h1 className="serif">{r.title}</h1>
      <p style={{ marginBottom: 16 }}><Link className="bt" href={`/admin/${res}/new`}>+ Nuevo {r.singular}</Link></p>
      <div className="box"><table><tbody>
        {items.map((it) => {
          const img = it.data.image || it.data.cover;
          return (
            <tr key={it.id}>
              <td style={{ width: 70 }}>{img && <img className="thumb" src={img} alt="" />}</td>
              <td><b>{it.data.title}</b><br /><span className="tag">{it.published ? 'Publicado' : 'Borrador'}</span> <span className="tag">orden {it.position}</span></td>
              <td style={{ textAlign: 'right' }}>{it.id > 0 ? <Link className="bt ghost" href={`/admin/${res}/${it.id}`}>Editar</Link> : <span className="tag">Solo lectura (sin BD)</span>}</td>
            </tr>
          );
        })}
      </tbody></table></div>
    </>
  );
}
