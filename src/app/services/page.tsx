import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import PageHead from '@/components/PageHead';
import { getItems, getSetting } from '@/lib/content';

export const metadata = { title: 'Servicios' };
export default async function Services() {
  const [p, items] = await Promise.all([getSetting('pages'), getItems('service')]);
  return (
    <Shell>
      <PageHead n={3} navKey="navServices" title={p.servicesTitle} intro={p.servicesIntro} />
      <section className="wrap section" style={{ paddingTop: 'clamp(32px,5vw,64px)' }}>
        {items.map((it, i) => {
          const d = it.data;
          return (
            <article className="lrow" key={it.id} id={it.slug}>
              <div className="n">{String(i + 1).padStart(2, '0')}</div>
              <Photo src={d.image} alt={d.title} />
              <div className="txt">
                <h2>{d.title}</h2>
                <p className="sub">{d.tagline}</p>
                <p style={{ maxWidth: '50ch' }}>{d.description}</p>
                {d.scope?.length > 0 && <ul>{d.scope.map((s: string, j: number) => <li key={j}>{s}</li>)}</ul>}
                {(d.priceLabel || d.duration) && <div className="price">{d.priceLabel}{d.duration && <span className="label" style={{ marginLeft: 12 }}>{d.duration}</span>}</div>}
                <div className="actions">
                  {d.bookingUrl && <a className="btn" href={d.bookingUrl} target="_blank" rel="noopener">{d.bookingLabel || 'Agenda tu asesoría'}</a>}
                  {d.paymentUrl && <a className="btn solid" href={d.paymentUrl} target="_blank" rel="noopener">{d.paymentLabel || 'Pagar'}</a>}
                  {!d.bookingUrl && !d.paymentUrl && <a className="btn solid" href="/contacto">Agenda tu asesoría</a>}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </Shell>
  );
}
