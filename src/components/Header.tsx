'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header({ brand, links }: { brand: string; links: { href: string; label: string }[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  return (
    <header className={`hdr ${solid && !open ? 'solid' : !open && path !== '/' && path !== '/about' ? 'ink' : ''}`}>
      <Link href="/" className="logo" style={open ? { position: 'relative', zIndex: 70, color: '#fff' } : undefined}>{brand}</Link>
      <nav className={`nav ${open ? 'open' : ''}`}>
        {links.map((l) => <Link key={l.href} href={l.href} className={path === l.href ? 'on' : ''}>{l.label}</Link>)}
      </nav>
      <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Cerrar' : 'Menú'}</button>
    </header>
  );
}
