import Link from 'next/link';
import Header from './Header';
import { getSetting } from '@/lib/content';

export default async function Shell({ children, light }: { children: React.ReactNode; light?: boolean }) {
  const s = await getSetting('site');
  const links = [
    { href: '/', label: s.navHome }, { href: '/about', label: s.navAbout }, { href: '/services', label: s.navServices },
    { href: '/experiences', label: s.navExperiences }, { href: '/journal', label: s.navJournal },
  ];
  const wa = s.whatsapp ? `https://wa.me/${String(s.whatsapp).replace(/\D/g, '')}` : '';
  return (
    <>
      <Header brand={s.brand} links={links} />
      <main style={light ? { paddingTop: 84 } : undefined}>{children}</main>
      <footer className="ftr">
        <div className="logo">{s.brand}</div>
        <p style={{ marginTop: '.8rem', opacity: .7 }}>{s.footerText}</p>
        <div className="cols eyebrow">
          <div>{links.map((l) => <Link key={l.href} href={l.href} style={{ marginBottom: 6 }}>{l.label}</Link>)}</div>
          <div>
            <Link href="/contacto">Contacto</Link>
            {s.instagram && <a href={s.instagram} target="_blank" rel="noopener">Instagram</a>}
            {wa && <a href={wa} target="_blank" rel="noopener">WhatsApp</a>}
            {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
          </div>
        </div>
        <small>© {new Date().getFullYear()} {s.brand}</small>
      </footer>
    </>
  );
}
