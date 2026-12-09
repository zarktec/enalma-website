import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import { getSetting } from '@/lib/content';

export const metadata = { title: 'Sobre Enalma' };
export default async function About() {
  const a = await getSetting('about');
  return (
    <Shell>
      <section className="hero short">
        <div className="bg"><Photo src={a.heroImage} eager /><style>{`.hero .bg .photo{height:100%}`}</style></div>
        <div className="in"><h1>{a.title}</h1><p className="lead">{a.intro}</p></div>
      </section>
      <section className="wrap section">
        {(a.sections ?? []).map((s: any, i: number) => (
          <div className="row" key={i}>
            <Photo src={s.image} />
            <div className="txt">
              <div className="eyebrow k">{s.kicker}</div>
              <h2>{s.heading}</h2>
              <p style={{ whiteSpace: 'pre-line', maxWidth: '52ch' }}>{s.body}</p>
            </div>
          </div>
        ))}
      </section>
    </Shell>
  );
}
