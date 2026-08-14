import './globals.css';
import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingContact } from '@/components/FloatingContact';
import { ScrollProgress } from '@/components/ScrollProgress';
import { IntroScreen } from '@/components/IntroScreen';
import { RevealProvider } from '@/components/RevealProvider';
import JsonLd from '@/components/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shubhamtraders.in'),
  title: {
    default: 'Shubham Traders — Premium Coriander Processing',
    template: '%s · Shubham Traders',
  },
  description:
    'Shubham Traders is a trusted coriander processing and trading company based in Neemuch, Madhya Pradesh. We specialize in machine cleaning, grading, sorting, and packaging for traders, wholesalers, and businesses.',
  keywords: [
    'coriander processing',
    'coriander seeds',
    'Neemuch coriander',
    'machine cleaned coriander',
    'coriander wholesaler',
    'graded coriander',
    'bulk coriander supply',
    'Madhya Pradesh spices',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://shubhamtraders.in',
    siteName: 'Shubham Traders',
    title: 'Shubham Traders — Premium Coriander Processing',
    description:
      'Trusted coriander processing and trading company based in Neemuch, Madhya Pradesh. Machine cleaning, grading, sorting, and packaging.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Shubham Traders — Premium Coriander Processing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shubham Traders — Premium Coriander Processing',
    description:
      'Trusted coriander processing and trading company based in Neemuch, Madhya Pradesh.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: 'https://shubhamtraders.in' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="font-sans">
        <RevealProvider>
          <ScrollProgress />
          <IntroScreen />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingContact />
        </RevealProvider>
      </body>
    </html>
  );
}
