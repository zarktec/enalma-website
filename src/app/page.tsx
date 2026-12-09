import Link from 'next/link';
import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import { getSetting } from '@/lib/content';

export default async function Home() {
  const h = await getSetting('home');
  return (
    <Shell>
      <section className="hero">
        <div className="bg"><Photo src={h.heroImage} eager className="" /><style>{`.hero .bg .photo{height:100%}`}</style></div>
        <div className="in">
          <div className="eyebrow">{h.heroEyebrow}</div>
          <h1>{h.heroTitle}</h1>
          <p className="lead">{h.heroSubtitle}</p>
          {h.ctaLabel && <Link href={h.ctaUrl || '/about'} className="btn light">{h.ctaLabel}</Link>}
        </div>
      </section>
      <section className="section wrap">
        <div className="worlds">
          {(h.worlds ?? []).map((w: any, i: number) => (
            <Link key={i} href={w.url || '#'} className="world">
              <img src={w.image} alt="" loading="lazy" />
              <div className="t"><div className="eyebrow">{w.label}</div><h3>{w.title}</h3></div>
            </Link>
          ))}
        </div>
      </section>
      {h.quote && (
        <section className="banner">
          <div className="bg"><Photo src={h.quoteImage} className="" /><style>{`.banner .bg .photo{height:100%}`}</style></div>
          <blockquote>{h.quote}</blockquote>
        </section>
      )}
    </Shell>
  );
}
