import React from 'react';
// Renderizador mínimo y seguro (sin HTML crudo): ## título, > cita, ![alt](url), párrafos.
export default function Markdown({ text }: { text: string }) {
  return <>{String(text ?? '').split(/\n{2,}/).map((b, i) => {
    const t = b.trim();
    if (!t) return null;
    if (t.startsWith('## ')) return <h2 key={i}>{t.slice(3)}</h2>;
    if (t.startsWith('> ')) return <blockquote key={i}>{t.slice(2)}</blockquote>;
    const im = t.match(/^!\[(.*?)\]\((https?:\/\/[^\s)]+)\)$/);
    if (im) return <img key={i} src={im[2]} alt={im[1]} loading="lazy" />;
    return <p key={i}>{t}</p>;
  })}</>;
}
