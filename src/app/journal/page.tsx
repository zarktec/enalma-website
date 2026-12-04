import Link from 'next/link';
import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import PageHead from '@/components/PageHead';
import { fmtDate, getItems, getSetting } from '@/lib/content';

export const metadata = { title: 'The Journal' };
export default async function Journal() {
  const [p, items] = await Promise.all([getSetting('pages'), getItems('article')]);
  return (
    <Shell>
      <PageHead n={5} navKey="navJournal" title={p.journalTitle} intro={p.journalIntro} />
      <section className="wrap section" style={{ paddingTop: 'clamp(32px,5vw,64px)' }}>
        <div className="cards">
          {items.map((it) => (
            <Link key={it.id} href={`/journal/${it.slug}`} className="card">
              <Photo src={it.data.cover} alt={it.data.title} />
              <div className="label">{it.data.category} / {fmtDate(it.data.publishedAt)}</div>
              <h3>{it.data.title}</h3>
              <p style={{ color: 'var(--mute)' }}>{it.data.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}
