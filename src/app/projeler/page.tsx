'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, MagnifyingGlassPlus } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';

const TATTOO_FILES = [
  '0B83D1EE-6603-4A47-A1B9-5BF542DD70F0.JPG.jpeg',
  '117D14F5-3CB6-4127-A655-8707CAC201AB.JPG.jpeg',
  '139614BE-D9CC-4C76-BB4F-A1244C97AECE.JPG.jpeg',
  '13F7A92F-81E1-441E-8685-C66F39C8D52D.JPG.jpeg',
  '239EC0B9-B961-4EFE-82F0-2CE53931F571.JPG.jpeg',
  '2496DF43-4B71-463E-AF35-70E4F9CC56C3.JPG.jpeg',
  '308C186C-DE3E-4334-9EB4-32AA828F67B8.JPG.jpeg',
  '36FB5775-F56C-4166-BDA1-ABAB6CCA4027.JPG.jpeg',
  '4706B282-D81E-4775-B6AB-AA7FF69016C5.JPG.jpeg',
  '51856CF1-0A10-42C2-BF3B-88D737387F6D.JPG.jpeg',
  '59FCBDF3-EE2E-42A0-B7E9-F79FC805C8B1.JPG.jpeg',
  '5AA1F00D-CC06-4821-9BCC-5E95669273B5.JPG.jpeg',
  '5CC54236-6274-4AAD-BF3C-4D62342D1D79.JPG.jpeg',
  '6085A0CD-704B-4964-8253-17D8AE254DB7.JPG.jpeg',
  '63E104EC-5A2D-40B3-8677-A5B495A89220.JPG.jpeg',
  '640F090E-9240-4C1A-AEC5-BAE337982EE3.JPG.jpeg',
  '691C78C8-2028-4B05-AF77-1C6FFA79363C.JPG.jpeg',
  '721AC8EF-D2FE-46F6-B607-ED30A60160F4.JPG.jpeg',
  '78F22F20-3312-485F-8DAC-30DD1C718F17.JPG.jpeg',
  '793EE2C2-C256-413D-A24A-93EFB59AF72C.JPG.jpeg',
  '88221E1A-C9AF-4920-BDD1-37DB0FE28915.JPG.jpeg',
  '8E78EEB8-7087-4C00-ADA8-E4C59B84BF5C.JPG.jpeg',
  '930E9358-C8BA-4E5E-B816-B1CCEAB8350F.JPG.jpeg',
  '97FD6AF4-08AD-4618-8C11-C3794893FFF1.JPG.jpeg',
  '9B1AC8CB-2C82-4BE1-BABB-B873F3CCB5F4.JPG.jpeg',
  '9BAE25C6-D591-442C-B49C-D311431017E2.JPG.jpeg',
  'A28E35A3-BF37-4478-BB2E-350855E5FAF7.JPG.jpeg',
  'A42ED57B-66FD-4764-9484-A8B3FD041ADD.JPG.jpeg',
  'A8A2812B-63C3-4570-ACE6-6A7F2664F67E.JPG.jpeg',
  'BEFA910F-AAD6-4E08-9771-0632A07F313F.JPG.jpeg',
  'CE39C3B3-28E1-4AD5-B984-24EC983DC0A5.JPG.jpeg',
  'E794F6E6-2271-47B7-A155-13D2F1789C44.JPG.jpeg',
  'F0A2B497-A93D-46D9-9304-7D58B4B92255.JPG.jpeg',
  'FD8EBE69-F169-4FC1-AB84-994BC611AAB0.JPG.jpeg',
  'IMG_0797.JPG.jpeg',
  'IMG_0798.JPG.jpeg',
  'IMG_1036.JPG.jpeg',
  'IMG_1185.JPG.jpeg',
  'IMG_1186.JPG.jpeg',
  'IMG_1187.JPG.jpeg',
  'IMG_4513.JPG.jpeg',
  'IMG_4572.JPG.jpeg',
  'IMG_4614.JPG.jpeg',
  'IMG_4677.JPG.jpeg',
  'IMG_4733.JPG.jpeg',
  'IMG_5007.JPG.jpeg',
  'IMG_5149.JPG.jpeg',
  'IMG_5227.JPG.jpeg',
  'IMG_5308.JPG.jpeg',
];

interface Work {
  id: number;
  src: string;
}

const WORKS: Work[] = TATTOO_FILES.map((file, i) => ({
  id: i + 1,
  src: `/tattoo/${file}`,
}));

export default function ProjelerPage() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<Work | null>(null);

  return (
    <>
      {/* HEADER */}
      <section className="pt-28 pb-8 lg:pt-36 lg:pb-12">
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
            className="text-[#6B5A64] text-base mt-2 max-w-[44ch]"
          >
            {t.projects.subtitle}
          </motion.p>
        </div>
      </section>

      {/* GALLERY — uniform portrait grid */}
      <section className="pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {WORKS.map((work, i) => (
              <motion.button
                key={work.id}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                onClick={() => setLightbox(work)}
                className="group relative w-full overflow-hidden rounded-xl cursor-pointer bg-[#FFB8E0]/20"
                aria-label={`Fotoğrafı büyüt ${work.id}`}
              >
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={work.src}
                    alt={`Deniz Enmutlu tattoo çalışması ${work.id}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#BE5985]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center">
                      <MagnifyingGlassPlus size={20} weight="bold" className="text-white" />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center border-t border-[#FFB8E0]/40">
        <div className="max-w-lg mx-auto px-4">
          <p className="font-script text-3xl text-[#BE5985] mb-2 pb-1">
            {t.contact.subtitle}
          </p>
          <p className="text-sm text-[#6B5A64] mb-6">{t.contact.eyebrow}</p>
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90dvh] max-w-[90vw] sm:max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full" style={{ aspectRatio: '3/4', maxHeight: '85dvh' }}>
                <Image
                  src={lightbox.src}
                  alt={`Deniz Enmutlu tattoo ${lightbox.id}`}
                  fill
                  className="object-contain rounded-lg"
                  sizes="(max-width: 640px) 90vw, 448px"
                  priority
                />
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-[#FFEDFA] transition-colors"
                aria-label="Kapat"
              >
                <X size={16} weight="bold" className="text-[#BE5985]" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
