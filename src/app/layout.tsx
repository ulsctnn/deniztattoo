import type { Metadata } from 'next';
import { Cormorant_Garamond, Bebas_Neue, DM_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const bebas = Bebas_Neue({
  variable: '--font-bebas',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Deniz Enmutlu | Antalya Dövme — Fine Line & Illustrative Tattoo',
    template: '%s | Deniz Enmutlu Tattoo',
  },
  description:
    'Antalya merkezde fine line ve illüstratif dövme. Dövme sanatçısı Deniz Enmutlu — ince çizgi, minimal ve illüstratif çalışmalar. WhatsApp ile hızlı randevu. Fine line tattoo artist in Antalya, Turkey.',
  keywords: [
    'antalya dövme',
    'antalya tattoo',
    'antalya dövmeci',
    'antalya dövme stüdyosu',
    'fine line tattoo antalya',
    'ince çizgi dövme',
    'minimal dövme antalya',
    'illüstratif dövme',
    'dövme sanatçısı antalya',
    'tattoo artist antalya',
    'muratpaşa dövme',
    'deniz enmutlu',
  ],
  authors: [{ name: 'Deniz Enmutlu' }],
  creator: 'Deniz Enmutlu',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Deniz Enmutlu | Antalya Dövme — Fine Line & Illustrative Tattoo',
    description:
      'Antalya merkezde fine line ve illüstratif dövme sanatçısı. WhatsApp ile hızlı randevu.',
    siteName: 'Deniz Enmutlu Tattoo',
    locale: 'tr_TR',
    alternateLocale: ['en_US', 'nl_NL'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deniz Enmutlu | Antalya Dövme — Fine Line & Illustrative Tattoo',
    description:
      'Antalya merkezde fine line ve illüstratif dövme sanatçısı. WhatsApp ile hızlı randevu.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TattooParlor',
      '@id': `${SITE_URL}/#studio`,
      name: 'Deniz Enmutlu Tattoo',
      alternateName: 'Deniz Enmutlu — Fine Line & Illustrative Tattoo',
      url: SITE_URL,
      image: `${SITE_URL}/logodeno.png`,
      telephone: '+905533659319',
      priceRange: '₺₺',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Veys Art Tattoo Studio',
        addressLocality: 'Antalya',
        addressRegion: 'Antalya',
        addressCountry: 'TR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 36.8720773,
        longitude: 30.6297789,
      },
      hasMap: 'https://maps.google.com/?q=Veys+Art+Tattoo+Studio+Antalya',
      areaServed: ['Antalya', 'Muratpaşa', 'Konyaaltı', 'Kepez'],
      sameAs: ['https://www.instagram.com/enmutludeniz.ink/'],
      founder: { '@id': `${SITE_URL}/#artist` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#artist`,
      name: 'Deniz Enmutlu',
      jobTitle: 'Tattoo Artist',
      description:
        'Fine line ve illüstratif dövme sanatçısı. Antalya merkezli, Hollanda guest spot dönemleri.',
      knowsAbout: ['Fine line tattoo', 'Illustrative tattoo', 'Minimal tattoo'],
      workLocation: { '@id': `${SITE_URL}/#studio` },
      sameAs: ['https://www.instagram.com/enmutludeniz.ink/'],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${cormorant.variable} ${bebas.variable} ${dmSans.variable}`}
    >
      <body className="min-h-[100dvh] flex flex-col paper-texture">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
