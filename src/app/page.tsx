import Link from 'next/link';
import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import { getSetting } from '@/lib/content';

export default async function Home() {
  const [h, s] = await Promise.all([getSetting('home'), getSetting('site')]);
  return (
    <Shell>
      <section className="hero">
        <div className="bg"><Photo src={h.heroImage} eager /></div>
        <div className="in">
          <div className="wm" aria-label={s.brand}>{s.brand}</div>
          <h1>{h.heroTitle}</h1>
          <div className="foot">
            <span className="label">{h.heroEyebrow}{h.heroSubtitle && <><br /><span style={{ opacity: .75 }}>{h.heroSubtitle}</span></>}</span>
            {h.ctaLabel && <Link href={h.ctaUrl || '/services'} className="btn light">{h.ctaLabel}</Link>}
          </div>
        </div>
      </section>

      {h.conceptTitle && (
        <section className="dark section wrap">
          <div className="concept">
            <h2>{h.conceptTitle}</h2>
            <p>{h.conceptText}</p>
            <ul className="vals">{(h.values ?? []).map((v: string, i: number) => <li key={i}><span>{String(i + 1).padStart(2, '0')} /</span>{v}</li>)}</ul>
          </div>
        </section>
      )}

      <section className="section wrap">
        <div className="worlds">
          {(h.worlds ?? []).map((w: any, i: number) => (
            <Link key={i} href={w.url || '#'} className="world">
              <img src={w.image} alt="" loading="lazy" />
              <div className="t"><div className="label">{w.label}</div><h3>{w.title}</h3></div>
            </Link>
          ))}
        </div>
      </section>

      {h.quote && (
        <section className="banner">
          <div className="bg"><Photo src={h.quoteImage} /></div>
          <blockquote>{h.quote}</blockquote>
        </section>
      )}
    </Shell>
  );
}
