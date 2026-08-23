'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { X, ArrowLeft, ArrowRight, MagnifyingGlassPlus } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

const TATTOO_FILES = [
  '0B83D1EE-6603-4A47-A1B9-5BF542DD70F0.JPG.jpeg',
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
  'C13E21F0-C661-4E9A-9FD2-41F3C323794F.JPG.jpeg',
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
  'hayyyy.JPG',
];

const WORKS = TATTOO_FILES.map((file, i) => ({ id: i + 1, src: `/tattoo/${file}` }));

export default function ProjelerPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxDir, setLightboxDir] = useState(0);
  const [cardW, setCardW] = useState(260);
  const [cardGap, setCardGap] = useState(20);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const lastInteractionRef = useRef(0);

  const cardH = Math.round(cardW * (4 / 3));

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) { setCardW(380); setCardGap(20); }
      else if (window.innerWidth >= 640) { setCardW(300); setCardGap(20); }
      else { setCardW(260); setCardGap(14); }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const markInteraction = useCallback(() => { lastInteractionRef.current = Date.now(); }, []);
  const prev = useCallback(() => { markInteraction(); setCurrent(c => (c - 1 + WORKS.length) % WORKS.length); }, [markInteraction]);
  const next = useCallback(() => setCurrent(c => (c + 1) % WORKS.length), []);
  const goTo = useCallback((i: number) => { markInteraction(); setCurrent(i); }, [markInteraction]);

  const lightboxPrev = useCallback(() => {
    setLightboxDir(-1);
    setLightboxIndex(i => i !== null ? (i - 1 + WORKS.length) % WORKS.length : null);
  }, []);
  const lightboxNext = useCallback(() => {
    setLightboxDir(1);
    setLightboxIndex(i => i !== null ? (i + 1) % WORKS.length : null);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') lightboxPrev();
        else if (e.key === 'ArrowRight') lightboxNext();
        else if (e.key === 'Escape') setLightboxIndex(null);
      } else {
        if (e.key === 'ArrowLeft') prev();
        else if (e.key === 'ArrowRight') { markInteraction(); next(); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex, prev, next, markInteraction, lightboxPrev, lightboxNext]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;
    const el = container.children[current] as HTMLElement | undefined;
    if (!el) return;
    const target = el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2;
    container.scrollTo({ left: target, behavior: 'smooth' });
  }, [current]);

  // Auto-play: her 3 saniyede bir saÄŸa geÃ§; lightbox aÃ§Ä±kken, sekme arka plandayken,
  // reduced-motion tercihinde veya son 6sn iÃ§inde manuel etkileÅŸim olduysa durur.
  useEffect(() => {
    if (lightboxIndex !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      if (Date.now() - lastInteractionRef.current < 6000) return;
      next();
    }, 3000);
    return () => clearInterval(id);
  }, [lightboxIndex, next]);

  const handleCarouselDragEnd = (_: unknown, info: PanInfo) => {
    markInteraction();
    const big = Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 300;
    if (!big) return;
    if (info.offset.x < 0 || info.velocity.x < 0) next();
    else prev();
  };

  const lightboxSlideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -60 : 60 }),
  };

  const handleLightboxDragEnd = (_: unknown, info: PanInfo) => {
    const big = Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 300;
    if (!big) return;
    if (info.offset.x < 0 || info.velocity.x < 0) lightboxNext();
    else lightboxPrev();
  };

  return (
    <>
      {/* HEADER */}
      <section className="pt-28 pb-10 lg:pt-36 lg:pb-14">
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

      {/* GALLERY */}
      <section className="bg-[#FFEDFA]">

        {/* â”€â”€ Cinematic Carousel â”€â”€ */}
        <motion.div
          className="relative overflow-hidden cursor-grab active:cursor-grabbing select-none"
          style={{ height: cardH + 48, touchAction: 'pan-y' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.04}
          onDragEnd={handleCarouselDragEnd}
        >
          {WORKS.map((work, i) => {
            let offset = i - current;
            const half = WORKS.length / 2;
            if (offset > half) offset -= WORKS.length;
            if (offset < -half) offset += WORKS.length;

            const isActive = offset === 0;
            const isNear = Math.abs(offset) <= 1;

            return (
              <motion.div
                key={work.id}
                animate={{
                  x: offset * (cardW + cardGap),
                  scale: isActive ? 1 : 0.8,
                  opacity: isNear ? (isActive ? 1 : 0.4) : 0,
                  zIndex: isActive ? 2 : 1,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 28, mass: 0.85 }}
                style={{
                  position: 'absolute',
                  top: 24,
                  left: '50%',
                  marginLeft: -cardW / 2,
                  width: cardW,
                  height: cardH,
                  pointerEvents: isNear ? 'auto' : 'none',
                  borderRadius: 20,
                  overflow: 'hidden',
                }}
                className="group"
                onClick={() => {
                  if (isActive) setLightboxIndex(i);
                  else goTo(i);
                }}
              >
                <Image
                  src={work.src}
                  alt={`Deniz Enmutlu tattoo ${work.id}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 400px"
                  priority={isActive}
                />
                {isActive && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#BE5985]/30 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <div className="w-13 h-13 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center">
                        <MagnifyingGlassPlus size={22} weight="bold" className="text-white" />
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* â”€â”€ Controls bar â”€â”€ */}
        <div className="flex items-center justify-between px-6 sm:px-14 pt-5 pb-4">
          <button
            onClick={prev}
            aria-label="Ã–nceki"
            className="w-10 h-10 rounded-full border border-[#BE5985]/25 hover:border-[#BE5985]/60 text-[#BE5985]/50 hover:text-[#BE5985] flex items-center justify-center transition-all duration-200 hover:bg-[#FFB8E0]/30"
          >
            <ArrowLeft size={16} />
          </button>

          <div className="flex flex-col items-center gap-2.5">
            <p className="text-[#BE5985]/50 text-xs tracking-[0.18em] tabular-nums">
              <span className="text-[#BE5985] text-lg font-light">{String(current + 1).padStart(2, '0')}</span>
              &ensp;/&ensp;
              {String(WORKS.length).padStart(2, '0')}
            </p>
            <div className="w-28 h-px bg-[#FFB8E0]/50 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#EC7FA9] to-[#BE5985] rounded-full"
                animate={{ width: `${((current + 1) / WORKS.length) * 100}%` }}
                transition={{ type: 'spring', stiffness: 180, damping: 28 }}
              />
            </div>
          </div>

          <button
            onClick={() => { markInteraction(); next(); }}
            aria-label="Sonraki"
            className="w-10 h-10 rounded-full border border-[#BE5985]/25 hover:border-[#BE5985]/60 text-[#BE5985]/50 hover:text-[#BE5985] flex items-center justify-center transition-all duration-200 hover:bg-[#FFB8E0]/30"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        {/* â”€â”€ Thumbnail strip â”€â”€ */}
        <div
          ref={thumbsRef}
          className="flex gap-1.5 overflow-x-auto px-4 pb-8 pt-1 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none' }}
        >
          {WORKS.map((work, i) => (
            <motion.button
              key={work.id}
              onClick={() => goTo(i)}
              animate={{
                opacity: i === current ? 1 : 0.3,
                scale: i === current ? 1 : 0.94,
              }}
              transition={{ duration: 0.18 }}
              className="relative flex-shrink-0 rounded-lg overflow-hidden"
              style={{
                width: 52,
                height: 69,
                outline: i === current ? '2px solid #EC7FA9' : '2px solid transparent',
                outlineOffset: 2,
              }}
            >
              <Image src={work.src} alt="" fill className="object-cover" sizes="52px" />
            </motion.button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center border-t border-[#FFB8E0]/40">
        <div className="max-w-lg mx-auto px-4">
          <p className="font-script text-3xl text-[#BE5985] mb-2 pb-1">{t.contact.subtitle}</p>
          <p className="text-sm text-[#6B5A64] mb-6">{t.contact.eyebrow}</p>
          <GlassButton onClick={() => router.push('/iletisim')} size="default">
            {t.nav.bookNow}
          </GlassButton>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] bg-black/96 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); lightboxPrev(); }}
              className="absolute left-3 sm:left-7 z-10 w-10 h-10 rounded-full border border-white/15 hover:border-white/45 text-white/45 hover:text-white flex items-center justify-center transition-all"
              aria-label="Ã–nceki"
            >
              <ArrowLeft size={16} />
            </button>

            {/* Image */}
            <div
              className="relative overflow-hidden"
              style={{ width: 'min(88vw, 480px)', maxHeight: '88dvh', aspectRatio: '3/4' }}
            >
              <AnimatePresence initial={false} custom={lightboxDir}>
                <motion.div
                  key={lightboxIndex}
                  custom={lightboxDir}
                  variants={lightboxSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.7 }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                  onClick={(e) => e.stopPropagation()}
                  drag="x"
                  dragConstraints={{ left: -80, right: 80 }}
                  dragElastic={0.6}
                  onDragEnd={handleLightboxDragEnd}
                >
                  <Image
                    src={WORKS[lightboxIndex].src}
                    alt={`Deniz Enmutlu tattoo ${WORKS[lightboxIndex].id}`}
                    fill
                    className="object-contain rounded-2xl pointer-events-none"
                    sizes="(max-width: 640px) 88vw, 480px"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/15 hover:border-white/45 text-white/45 hover:text-white flex items-center justify-center transition-all"
              aria-label="Kapat"
            >
              <X size={15} />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); lightboxNext(); }}
              className="absolute right-3 sm:right-7 z-10 w-10 h-10 rounded-full border border-white/15 hover:border-white/45 text-white/45 hover:text-white flex items-center justify-center transition-all"
              aria-label="Sonraki"
            >
              <ArrowRight size={16} />
            </button>

            {/* Counter */}
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/30 text-xs tabular-nums tracking-widest">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(WORKS.length).padStart(2, '0')}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

