import Link from 'next/link';
import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import { fmtDate, getItems, getSetting } from '@/lib/content';

export const metadata = { title: 'The Journal' };
export default async function Journal() {
  const [p, items] = await Promise.all([getSetting('pages'), getItems('article')]);
  return (
    <Shell light>
      <section className="wrap" style={{ paddingTop: 'clamp(32px,6vw,80px)' }}>
        <div className="eyebrow">Enalma</div>
        <h1 style={{ marginTop: '.2em' }}>{p.journalTitle}</h1>
        <p className="lead" style={{ marginTop: '1.2rem' }}>{p.journalIntro}</p>
      </section>
      <section className="wrap section">
        <div className="cards">
          {items.map((it) => (
            <Link key={it.id} href={`/journal/${it.slug}`} className="card">
              <Photo src={it.data.cover} alt={it.data.title} />
              <div className="eyebrow">{it.data.category} · {fmtDate(it.data.publishedAt)}</div>
              <h3>{it.data.title}</h3>
              <p style={{ color: 'var(--mute)' }}>{it.data.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}
