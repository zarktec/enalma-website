import { getSetting } from '@/lib/content';

// Cabecera editorial de página: "ENALMA / EDITORIAL IDENTITY ——— 02 / SERVICIOS"
export default async function PageHead({ n, navKey, section, title, intro }: { n: number; navKey?: string; section?: string; title: string; intro?: string }) {
  const s = await getSetting('site');
  return (
    <section className="wrap pagehead">
      <div className="chrome label">
        <span>{s.brand} / {s.brandKicker}</span>
        <span>{String(n).padStart(2, '0')} / {section ?? (navKey ? s[navKey] : '')}</span>
      </div>
      <h1>{title}</h1>
      {intro && <p className="lead">{intro}</p>}
    </section>
  );
}
