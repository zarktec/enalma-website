import { notFound } from 'next/navigation';
import AdminForm from '@/components/admin/AdminForm';
import { getSetting } from '@/lib/content';
import { SETTINGS_FORMS } from '@/lib/resources';
import { saveSetting } from '../../../actions';

export default async function Settings({ params, searchParams }: { params: Promise<{ key: string }>; searchParams: Promise<{ ok?: string }> }) {
  const { key } = await params;
  const form = SETTINGS_FORMS[key];
  if (!form) notFound();
  const values = await getSetting(key);
  return (
    <>
      <h1 className="serif">{form.title}</h1>
      {(await searchParams).ok && <div className="box" style={{ borderColor: 'green' }}>Guardado ✓</div>}
      <AdminForm fields={form.fields} values={values} action={saveSetting.bind(null, key)} />
    </>
  );
}
