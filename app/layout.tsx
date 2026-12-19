import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const manrope = localFont({
  src: './manrope.woff2',
  weight: '400 800',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rehan Sheak — Student & Researcher',
  description: 'Rehan Sheak’s portfolio of mathematics, physics, computational science, and interdisciplinary projects in medicine and scientific communication.',
};

export const viewport: Viewport = { themeColor: '#040507' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
