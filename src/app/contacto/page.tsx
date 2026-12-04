import Shell from '@/components/Shell';
import ContactForm from '@/components/ContactForm';
import { getSetting } from '@/lib/content';

export const metadata = { title: 'Contacto' };
export default async function Contact() {
  const p = await getSetting('pages');
  return (
    <Shell light>
      <section className="wrap section">
        <h1>{p.contactTitle}</h1>
        <p className="lead" style={{ margin: '1.2rem 0 3rem' }}>{p.contactIntro}</p>
        <ContactForm />
      </section>
    </Shell>
  );
}
