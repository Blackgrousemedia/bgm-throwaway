import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Black Grouse One Website Starter',
  description: 'Canonical website starter for Black Grouse One projects.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
