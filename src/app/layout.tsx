import type { Metadata } from 'next';
import { Cormorant_Garamond, Bebas_Neue, DM_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
  title: 'Deniz Enmutlu | Fine Line & Illustrative Tattoo',
  description: 'Fine line ve illüstratif dövme sanatçısı. Antalya ve Hollanda merkezli. Fine line and illustrative tattoo artist based in Antalya and the Netherlands.',
  keywords: ['tattoo', 'fine line', 'illustrative', 'antalya', 'tattoo artist', 'dövme', 'dövme sanatçısı'],
  icons: {
    icon: '/logodeno.png',
    apple: '/logodeno.png',
  },
  openGraph: {
    title: 'Deniz Enmutlu | Fine Line & Illustrative Tattoo',
    description: 'Fine line ve illüstratif dövme sanatçısı - Antalya & Hollanda',
    siteName: 'Deniz Enmutlu Tattoo',
    locale: 'tr_TR',
    images: [{ url: '/logodeno.png' }],
  },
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
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
