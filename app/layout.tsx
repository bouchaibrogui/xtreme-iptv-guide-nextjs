import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://xtreme-iptv-guide.com'),
  title: {
    default: 'Xtreme IPTV Guide | Setup, Install & Fix',
    template: '%s | Xtreme IPTV Guide',
  },
  description:
    'Step-by-step Xtreme IPTV setup guides: install on Firestick, Smart TV, Android TV, Apple TV and Roku, fix login and buffering problems, and tune 4K settings. Free 24h trial.',
  keywords: ['xtreme iptv setup guide', 'how to install xtreme iptv on firestick', 'xtreme iptv guide', 'xtreme iptv not working fix', 'xtreme iptv login guide', 'iptv free trial'],
  alternates: {
    canonical: 'https://xtreme-iptv-guide.com/',
    languages: { en: 'https://xtreme-iptv-guide.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://xtreme-iptv-guide.com/',
    siteName: 'Xtreme IPTV Guide',
    title: 'Xtreme IPTV Guide | Setup, Install & Fix',
    description: 'Step-by-step Xtreme IPTV setup guides for Firestick, Smart TV, Android TV, Apple TV and Roku. Fix login and buffering, tune 4K. Free 24h trial.',
    images: [{ url: '/hero-xtreme-guide.jpg', width: 1600, height: 900, alt: 'Xtreme IPTV setup guides — install and watch in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Xtreme IPTV Guide | Setup, Install & Fix',
    description: 'Step-by-step Xtreme IPTV setup guides for Firestick, Smart TV, Android TV, Apple TV and Roku. Free 24h trial.',
    images: ['/hero-xtreme-guide.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon.png', type: 'image/png' }, { url: '/logo-xtreme-guide.svg', type: 'image/svg+xml' }], apple: '/favicon.png' },
  robots: { index: true, follow: true },
  other: {
    'msvalidate.01': 'E37583D7AAC066138F23618DBD2D9E87',
    'google-site-verification': 'ax4HakBHUQiXGa-eWySUEQRwnj7SVcSArdokZGX3wZg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
