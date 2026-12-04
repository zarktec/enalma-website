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
    <Shell>
      <section className="wrap" style={{ paddingTop: 'clamp(88px,12vw,120px)', maxWidth: 1100, marginInline: 'auto' }}>
        <div className="chrome label"><span>{d.category}</span><span>{fmtDate(d.publishedAt)}{d.author && ` / ${d.author}`}</span></div>
        <h1 style={{ fontSize: 'clamp(2.4rem,7vw,5.5rem)', margin: 'clamp(24px,4vw,48px) 0 clamp(20px,3vw,40px)' }}>{d.title}</h1>
        <Photo src={d.cover} alt={d.title} eager className="" />
        <style>{`.wrap>.photo{aspect-ratio:16/10}@media(max-width:700px){.wrap>.photo{aspect-ratio:4/5}}`}</style>
      </section>
      <section className="wrap section"><div className="article"><Markdown text={d.body} /></div></section>
    </Shell>
  );
}
