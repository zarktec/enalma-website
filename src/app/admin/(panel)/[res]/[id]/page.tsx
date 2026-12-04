import { notFound } from 'next/navigation';
import AdminForm from '@/components/admin/AdminForm';
import { getItemById } from '@/lib/content';
import { RESOURCES } from '@/lib/resources';
import { deleteItem, saveItem } from '../../../actions';

export default async function Edit({ params }: { params: Promise<{ res: string; id: string }> }) {
  const { res, id } = await params;
  const r = RESOURCES[res];
  if (!r) notFound();
  const isNew = id === 'new';
  const it = isNew ? null : await getItemById(Number(id));
  if (!isNew && (!it || it.type !== r.type)) notFound();
  return (
    <>
      <h1 className="serif">{isNew ? `Nuevo ${r.singular}` : it!.data.title}</h1>
      <AdminForm
        fields={r.fields} values={it?.data ?? {}} action={saveItem.bind(null, res, id)}
        item={{ slug: it?.slug ?? '', position: it?.position ?? 10, published: it?.published ?? true, isNew }}
      >
        {!isNew && <button className="bt red" formAction={deleteItem.bind(null, res, Number(id))} formNoValidate>Eliminar</button>}
      </AdminForm>
    </>
  );
}
