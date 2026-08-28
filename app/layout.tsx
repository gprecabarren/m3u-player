import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Neko IPTV — Tu televisión, a tu manera',
  description: 'Reproductor IPTV personalizable para Samsung y LG.',
  icons: { icon: '/neko-logo.png' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
