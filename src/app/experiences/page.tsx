import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import PageHead from '@/components/PageHead';
import { fmtDate, getItems, getSetting } from '@/lib/content';

export const metadata = { title: 'Experiencias' };
const KIND: Record<string, string> = { presencial: 'Presencial', virtual: 'Virtual', proyecto: 'Proyecto' };
export default async function Experiences() {
  const [p, items] = await Promise.all([getSetting('pages'), getItems('experience')]);
  return (
    <Shell>
      <PageHead n={4} navKey="navExperiences" title={p.experiencesTitle} intro={p.experiencesIntro} />
      <section className="wrap section" style={{ paddingTop: 'clamp(32px,5vw,64px)' }}>
        {items.map((it, i) => {
          const d = it.data;
          return (
            <article className="lrow" key={it.id}>
              <div className="n">{String(i + 1).padStart(2, '0')}</div>
              <Photo src={d.image} alt={d.title} />
              <div className="txt">
                <div className="label">{KIND[d.kind] ?? d.kind}</div>
                <h2>{d.title}</h2>
                <p className="sub">{d.tagline}</p>
                <p style={{ maxWidth: '50ch' }}>{d.description}</p>
                {(d.date || d.location) && (
                  <p className="label">{d.date && <>{d.dateLabel ? `${d.dateLabel}: ` : ''}{fmtDate(d.date)}</>}{d.date && d.location && ' / '}{d.location}</p>
                )}
                {d.priceLabel && <div className="price">{d.priceLabel}</div>}
                {d.ctaUrl && <div className="actions"><a className="btn solid" href={d.ctaUrl} target="_blank" rel="noopener">{d.ctaLabel || 'Reservar lugar'}</a></div>}
              </div>
            </article>
          );
        })}
      </section>
    </Shell>
  );
}
