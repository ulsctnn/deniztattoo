import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projeler — Fine Line Dövme Çalışmaları',
  description:
    'Deniz Enmutlu dövme portfolyosu: Antalya stüdyosunda yapılan fine line, minimal ve illüstratif dövme çalışmaları. İlham almak için galeriye göz atın.',
  alternates: { canonical: '/projeler' },
  openGraph: {
    url: '/projeler',
    title: 'Projeler — Fine Line Dövme Çalışmaları | Deniz Enmutlu Tattoo',
    description:
      'Antalya stüdyosunda yapılan fine line, minimal ve illüstratif dövme çalışmaları.',
  },
};

export default function ProjelerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
