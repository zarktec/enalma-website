import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import PageHead from '@/components/PageHead';
import { getSetting } from '@/lib/content';

export const metadata = { title: 'Sobre Enalma' };
export default async function About() {
  const a = await getSetting('about');
  return (
    <Shell>
      <PageHead n={2} navKey="navAbout" title={a.title} intro={a.intro} />
      <section className="wrap" style={{ marginTop: 'clamp(32px,5vw,64px)' }}>
        <Photo src={a.heroImage} eager className="" />
        <style>{`.wrap>.photo{aspect-ratio:16/8}@media(max-width:700px){.wrap>.photo{aspect-ratio:4/5}}`}</style>
      </section>
      <section className="wrap section">
        {(a.sections ?? []).map((s: any, i: number) => (
          <div className="row" key={i}>
            <Photo src={s.image} />
            <div className="txt">
              <div className="label">{String(i + 1).padStart(2, '0')} / {s.kicker}</div>
              <h2>{s.heading}</h2>
              <p style={{ whiteSpace: 'pre-line', maxWidth: '50ch' }}>{s.body}</p>
            </div>
          </div>
        ))}
      </section>
    </Shell>
  );
}
