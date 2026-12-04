import type { Metadata, Viewport } from 'next';
import '@fontsource/bodoni-moda/400.css';
import '@fontsource/bodoni-moda/400-italic.css';
import '@fontsource/bodoni-moda/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import './globals.css';
import { getSetting } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#161616' };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSetting('site');
  return {
    title: s.seoTitle, description: s.seoDescription,
    openGraph: { title: s.seoTitle, description: s.seoDescription, images: s.ogImage ? [s.ogImage] : [] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSetting('site');
  return (
    <html lang="es">
      <body data-tone={s.photoTone || 'desaturado'}>{children}</body>
    </html>
  );
}
