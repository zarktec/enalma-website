import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import './globals.css';
import { getSetting } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#151311' };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSetting('site');
  return {
    title: s.seoTitle, description: s.seoDescription,
    openGraph: { title: s.seoTitle, description: s.seoDescription, images: s.ogImage ? [s.ogImage] : [] },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
