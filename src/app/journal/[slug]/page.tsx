import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import Photo from '@/components/Photo';
import Markdown from '@/components/Markdown';
import { fmtDate, getItem } from '@/lib/content';

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const it = await getItem('article', (await params).slug);
  return it ? { title: it.data.title, description: it.data.excerpt, openGraph: { images: it.data.cover ? [it.data.cover] : [] } } : {};
}
export default async function Article({ params }: P) {
  const it = await getItem('article', (await params).slug);
  if (!it) notFound();
  const d = it.data;
  return (
    <Shell light>
      <section className="wrap" style={{ paddingTop: 'clamp(32px,6vw,80px)', maxWidth: 1100, marginInline: 'auto' }}>
        <div className="eyebrow">{d.category} · {fmtDate(d.publishedAt)}{d.author && ` · ${d.author}`}</div>
        <h1 style={{ fontSize: 'clamp(2.4rem,7vw,5.5rem)', margin: '.3em 0 .6em' }}>{d.title}</h1>
        <Photo src={d.cover} alt={d.title} eager className="" />
        <style>{`.wrap>.photo{aspect-ratio:16/10}@media(max-width:700px){.wrap>.photo{aspect-ratio:4/5}}`}</style>
      </section>
      <section className="wrap section"><div className="article"><Markdown text={d.body} /></div></section>
    </Shell>
  );
}
