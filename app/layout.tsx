import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SpiritOS POC',
  description: 'Contributor organizing system for grassroots airline movement',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
