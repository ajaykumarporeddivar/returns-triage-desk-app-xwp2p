import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Returns Triage Desk — Streamline your returns, recover your margin.',
  description: 'A micro-SaaS product designed for E-commerce operations managers within Shopify stores, addressing the critical problem of lost margin due to manually reviewed return requests lacking consistent priority.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        {/* Persistent Demo Mode Banner */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
          <span>⚡ Demo Mode — Returns Triage Desk · Built with NEXUS OS</span>
          <Link href="/dashboard" className="text-white hover:underline">
            Open Dashboard →
          </Link>
        </div>
        <div className="pt-9"> {/* Offset for the fixed top banner */}
          {children}
        </div>
      </body>
    </html>
  );
}