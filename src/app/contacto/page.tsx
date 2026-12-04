import Shell from '@/components/Shell';
import PageHead from '@/components/PageHead';
import ContactForm from '@/components/ContactForm';
import { getSetting } from '@/lib/content';

export const metadata = { title: 'Contacto' };
export default async function Contact() {
  const p = await getSetting('pages');
  return (
    <Shell>
      <PageHead n={6} section="Contacto" title={p.contactTitle} intro={p.contactIntro} />
      <section className="wrap section" style={{ paddingTop: 'clamp(32px,5vw,64px)' }}>
        <ContactForm />
      </section>
    </Shell>
  );
}
