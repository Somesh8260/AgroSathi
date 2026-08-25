import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';

export const viewport: Viewport = {
  themeColor: '#064e3b',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'AgroSathi AI — Digital Agriculture Network & Public Good',
  description: 'Interoperable Digital Public Infrastructure for AI crop diagnostics, offline-first farmer advisory, satellite monitoring, and soil health management.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'AgroSathi AI',
  },
  openGraph: {
    title: 'AgroSathi AI — Digital Agriculture Network',
    description: 'Farmer-first AI advisory, satellite crop monitoring, and resilient offline agricultural intelligence.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgroSathi AI — Digital Agriculture Network',
    description: 'Farmer-first AI advisory, satellite crop monitoring, and resilient offline agricultural intelligence.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#064e3b" />
      </head>
      <body suppressHydrationWarning className="bg-stone-100 text-stone-900 antialiased min-h-screen">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
