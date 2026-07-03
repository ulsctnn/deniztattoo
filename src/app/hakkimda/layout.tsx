import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hakkımda — Antalya Dövme Sanatçısı',
  description:
    'Deniz Enmutlu kimdir? 2021\'den beri fine line ve illüstratif dövme yapan, Antalya merkezli dövme sanatçısı. Hollanda guest spot dönemleri ve çalışma yaklaşımı.',
  alternates: { canonical: '/hakkimda' },
  openGraph: {
    url: '/hakkimda',
    title: 'Hakkımda — Antalya Dövme Sanatçısı | Deniz Enmutlu Tattoo',
    description:
      '2021\'den beri fine line ve illüstratif dövme yapan, Antalya merkezli dövme sanatçısı.',
  },
};

export default function HakkimdaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
