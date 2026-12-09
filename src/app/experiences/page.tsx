import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import { fmtDate, getItems, getSetting } from '@/lib/content';

export const metadata = { title: 'Experiencias' };
const KIND: Record<string, string> = { presencial: 'Presencial', virtual: 'Virtual', proyecto: 'Proyecto' };
export default async function Experiences() {
  const [p, items] = await Promise.all([getSetting('pages'), getItems('experience')]);
  return (
    <Shell light>
      <section className="wrap" style={{ paddingTop: 'clamp(32px,6vw,80px)' }}>
        <div className="eyebrow">Enalma</div>
        <h1 style={{ marginTop: '.2em' }}>{p.experiencesTitle}</h1>
        <p className="lead" style={{ marginTop: '1.2rem' }}>{p.experiencesIntro}</p>
      </section>
      <section className="wrap section">
        {items.map((it) => {
          const d = it.data;
          return (
            <article className="row" key={it.id}>
              <Photo src={d.image} alt={d.title} />
              <div className="txt">
                <div className="eyebrow k">{KIND[d.kind] ?? d.kind} — {d.tagline}</div>
                <h2>{d.title}</h2>
                <p style={{ maxWidth: '50ch' }}>{d.description}</p>
                {(d.date || d.location) && (
                  <p className="eyebrow">{d.date && <>{d.dateLabel ? `${d.dateLabel}: ` : ''}{fmtDate(d.date)}</>}{d.date && d.location && ' · '}{d.location}</p>
                )}
                {d.priceLabel && <div className="price">{d.priceLabel}</div>}
                {d.ctaUrl && <div className="actions"><a className="btn solid" href={d.ctaUrl} target="_blank" rel="noopener">{d.ctaLabel || 'Reservar'}</a></div>}
              </div>
            </article>
          );
        })}
      </section>
    </Shell>
  );
}
