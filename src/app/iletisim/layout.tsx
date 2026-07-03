import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'İletişim & Randevu — Antalya Dövme Stüdyosu',
  description:
    'Antalya merkezde dövme randevusu: Veys Art Tattoo Studio. WhatsApp ile hızlı iletişim, konsültasyon ve randevu formu. Tel: +90 553 365 9319.',
  alternates: { canonical: '/iletisim' },
  openGraph: {
    url: '/iletisim',
    title: 'İletişim & Randevu — Antalya Dövme Stüdyosu | Deniz Enmutlu Tattoo',
    description:
      'Antalya merkezde dövme randevusu. WhatsApp ile hızlı iletişim ve randevu formu.',
  },
};

export default function IletisimLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
