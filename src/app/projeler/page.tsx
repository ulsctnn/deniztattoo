'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowUpRight } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';

type Category = 'all' | 'fineline' | 'illustrative' | 'minimal';

interface Work {
  id: number;
  src: string;
  alt: string;
  category: Exclude<Category, 'all'>;
  size: 'square' | 'tall' | 'wide';
}

const WORKS: Work[] = [
  { id: 1, src: 'https://picsum.photos/seed/fineline-rose-wrist/600/750', alt: 'Fine line rose on wrist', category: 'fineline', size: 'tall' },
  { id: 2, src: 'https://picsum.photos/seed/illustrative-moon-phases/600/600', alt: 'Illustrative moon phases', category: 'illustrative', size: 'square' },
  { id: 3, src: 'https://picsum.photos/seed/minimal-dot-tattoo-ankle/500/600', alt: 'Minimal dot work ankle', category: 'minimal', size: 'tall' },
  { id: 4, src: 'https://picsum.photos/seed/fineline-botanical-arm/700/500', alt: 'Fine line botanical arm', category: 'fineline', size: 'wide' },
  { id: 5, src: 'https://picsum.photos/seed/illustrative-butterfly-back/600/600', alt: 'Illustrative butterfly', category: 'illustrative', size: 'square' },
  { id: 6, src: 'https://picsum.photos/seed/minimal-wave-collarbone/600/600', alt: 'Minimal wave collarbone', category: 'minimal', size: 'square' },
  { id: 7, src: 'https://picsum.photos/seed/fineline-dragonfly-shoulder/600/750', alt: 'Fine line dragonfly', category: 'fineline', size: 'tall' },
  { id: 8, src: 'https://picsum.photos/seed/illustrative-fox-forearm/600/600', alt: 'Illustrative fox forearm', category: 'illustrative', size: 'square' },
  { id: 9, src: 'https://picsum.photos/seed/minimal-geometric-spine/500/700', alt: 'Minimal geometric spine', category: 'minimal', size: 'tall' },
  { id: 10, src: 'https://picsum.photos/seed/fineline-sunflower-rib/700/450', alt: 'Fine line sunflower rib', category: 'fineline', size: 'wide' },
  { id: 11, src: 'https://picsum.photos/seed/illustrative-cat-wrist/600/600', alt: 'Illustrative cat wrist', category: 'illustrative', size: 'square' },
  { id: 12, src: 'https://picsum.photos/seed/minimal-line-art-neck/600/600', alt: 'Minimal line art neck', category: 'minimal', size: 'square' },
];

export default function ProjelerPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Category>('all');
  const [lightbox, setLightbox] = useState<Work | null>(null);

  const filters: { key: Category; label: string }[] = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'fineline', label: t.projects.filterFineLine },
    { key: 'illustrative', label: t.projects.filterIllustrative },
    { key: 'minimal', label: t.projects.filterMinimal },
  ];

  const filtered = active === 'all' ? WORKS : WORKS.filter((w) => w.category === active);

  return (
    <>
      {/* HEADER */}
      <section className="pt-28 pb-10 lg:pt-36 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.22em] uppercase text-[#EC7FA9] font-medium mb-3"
          >
            {t.projects.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-script text-[clamp(3rem,10vw,6rem)] text-[#BE5985] leading-tight pb-1"
          >
            {t.projects.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#6B5A64] text-base mt-2 max-w-[40ch]"
          >
            {t.projects.subtitle}
          </motion.p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="pb-10 sticky top-[64px] lg:top-[72px] z-30 bg-[#FFEDFA]/95 backdrop-blur-sm border-b border-[#FFB8E0]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`shrink-0 text-sm font-medium px-5 py-2 rounded-full border transition-all ${
                  active === f.key
                    ? 'bg-[#BE5985] text-white border-[#BE5985]'
                    : 'bg-transparent text-[#6B5A64] border-[#FFB8E0] hover:border-[#EC7FA9] hover:text-[#BE5985]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((work) => (
                <motion.button
                  key={work.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setLightbox(work)}
                  className={`group relative overflow-hidden rounded-2xl bg-[#FFB8E0]/20 cursor-pointer ${
                    work.size === 'tall' ? 'row-span-2' : work.size === 'wide' ? 'col-span-2' : ''
                  }`}
                  aria-label={`Büyüt: ${work.alt}`}
                >
                  <div
                    className={`relative w-full ${
                      work.size === 'tall'
                        ? 'aspect-[3/5]'
                        : work.size === 'wide'
                        ? 'aspect-[16/7]'
                        : 'aspect-square'
                    }`}
                  >
                    <Image
                      src={work.src}
                      alt={work.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-[#BE5985]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <ArrowUpRight size={24} weight="bold" className="text-white" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center border-t border-[#FFB8E0]/40">
        <div className="max-w-lg mx-auto px-4">
          <p className="font-script text-3xl text-[#BE5985] mb-4 pb-1">
            {t.contact.subtitle}
          </p>
          <Link
            href="/iletisim"
            className="inline-flex items-center gap-2 bg-[#BE5985] text-white font-medium px-8 py-3 rounded-full hover:bg-[#EC7FA9] transition-colors text-sm"
          >
            {t.nav.bookNow}
          </Link>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-lg w-full max-h-[85dvh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="polaroid">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#FFB8E0]/20 max-h-[70dvh]">
                  <Image
                    src={lightbox.src}
                    alt={lightbox.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 90vw, 512px"
                  />
                </div>
                <p className="text-center font-script text-lg text-[#BE5985] mt-2">
                  {lightbox.alt}
                </p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-[#FFEDFA] transition-colors"
                aria-label="Kapat"
              >
                <X size={18} weight="bold" className="text-[#BE5985]" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
