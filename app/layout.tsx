import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ship & Earn - Decentralized Delivery Bounties',
  description: 'Decentralized delivery bounties, earned your way.',
  keywords: ['delivery', 'bounties', 'base', 'crypto', 'earn'],
  openGraph: {
    title: 'Ship & Earn',
    description: 'Decentralized delivery bounties, earned your way.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
