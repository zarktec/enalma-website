import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import { getItems, getSetting } from '@/lib/content';

export const metadata = { title: 'Servicios' };
export default async function Services() {
  const [p, items] = await Promise.all([getSetting('pages'), getItems('service')]);
  return (
    <Shell light>
      <section className="wrap" style={{ paddingTop: 'clamp(32px,6vw,80px)' }}>
        <div className="eyebrow">Enalma</div>
        <h1 style={{ marginTop: '.2em' }}>{p.servicesTitle}</h1>
        <p className="lead" style={{ marginTop: '1.2rem' }}>{p.servicesIntro}</p>
      </section>
      <section className="wrap section">
        {items.map((it, i) => {
          const d = it.data;
          return (
            <article className="row" key={it.id} id={it.slug}>
              <Photo src={d.image} alt={d.title} />
              <div className="txt">
                <div className="eyebrow k">{String(i + 1).padStart(2, '0')} — {d.tagline}</div>
                <h2>{d.title}</h2>
                <p style={{ maxWidth: '50ch' }}>{d.description}</p>
                {d.scope?.length > 0 && <ul>{d.scope.map((s: string, j: number) => <li key={j}>{s}</li>)}</ul>}
                {(d.priceLabel || d.duration) && <div className="price">{d.priceLabel}{d.duration && <span className="eyebrow" style={{ marginLeft: 12 }}>{d.duration}</span>}</div>}
                <div className="actions">
                  {d.bookingUrl && <a className="btn" href={d.bookingUrl} target="_blank" rel="noopener">{d.bookingLabel || 'Agendar'}</a>}
                  {d.paymentUrl && <a className="btn solid" href={d.paymentUrl} target="_blank" rel="noopener">{d.paymentLabel || 'Pagar'}</a>}
                  {!d.bookingUrl && !d.paymentUrl && <a className="btn" href="/contacto">Consultar</a>}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </Shell>
  );
}
