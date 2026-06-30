'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { useLanguage } from '@/contexts/LanguageContext';

const FRAME_COUNT = 200;

const frames = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/frames/frame_${String(i + 1).padStart(3, '0')}.png`
);

export default function HeadScrollSection() {
  const { t } = useLanguage();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const BUBBLES = [
    { script: true, text: t.headSection.greeting },
    { text: t.headSection.bio1 },
    { text: t.headSection.bio2 },
  ];

  const RIGHT_CARDS = [
    { label: 'Instagram', value: '@enmutludeniz.ink' },
    { label: t.booking.tr, value: t.booking.trDates },
    { label: t.booking.nl, value: t.booking.nlDates },
  ];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(Array(FRAME_COUNT).fill(null));

  const [bubble1, setBubble1] = useState(false);
  const [bubble2, setBubble2] = useState(false);
  const [bubble3, setBubble3] = useState(false);
  const [rightShown, setRightShown] = useState(false);
  const leftShown = bubble1;

  // Cache 2d context once
  useEffect(() => {
    if (canvasRef.current) {
      ctxRef.current = canvasRef.current.getContext('2d');
    }
  }, []);

  // Pre-decode all frames into ImageBitmap — zero decode cost at draw time
  useEffect(() => {
    frames.forEach(async (src, i) => {
      try {
        const res = await fetch(src);
        const blob = await res.blob();
        const bmp = await createImageBitmap(blob);
        bitmapsRef.current[i] = bmp;
        if (i === 0) {
          const canvas = canvasRef.current;
          const ctx = ctxRef.current;
          if (canvas && ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
          }
        }
      } catch {
        // fallback: browser will serve from HTTP cache
      }
    });
  }, []);

  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    const bmp = bitmapsRef.current[idx];
    if (!canvas || !ctx || !bmp) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(Math.floor(v * FRAME_COUNT), FRAME_COUNT - 1);
    drawFrame(idx);
    if (v >= 0.22) setBubble1(true);
    if (v >= 0.32) setBubble2(true);
    if (v >= 0.42) setBubble3(true);
    if (v >= 0.56) setRightShown(true);
  });

  const videoScale = useTransform(scrollYProgress, [0, 0.12], [0.82, 1]);

  const cardTransition = { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-[#FFEDFA]">

        {/* Radial glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full bg-[#FFB8E0]/25 blur-3xl" />
        </div>

        {/* iMessage bubbles — left */}
        <div className="absolute left-4 sm:left-6 lg:left-[8%] xl:left-[12%] z-10 hidden sm:flex items-end gap-2 max-w-[230px] lg:max-w-[280px]">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={bubble1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 w-9 h-9 lg:w-11 lg:h-11 rounded-full overflow-hidden bg-[#FFB8E0] self-end mb-0.5"
          >
            <img src="/frames/frame_200.png" alt="Deniz" className="w-full h-full object-cover object-top" />
          </motion.div>

          {/* Bubble stack */}
          <div className="flex flex-col gap-1.5">
            {[bubble1, bubble2, bubble3].map((shown, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="px-3.5 py-2.5 shadow-sm rounded-[18px] rounded-bl-[5px] bg-white/90 backdrop-blur-sm border border-[#FFB8E0]/40"
              >
                {i === 0 ? (
                  <p className="font-script text-2xl lg:text-3xl text-[#BE5985] leading-tight">
                    {BUBBLES[0].text}
                  </p>
                ) : (
                  <p className="text-xs lg:text-sm text-[#2B2B2B] leading-relaxed">
                    {BUBBLES[i].text}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Head frames — canvas, ImageBitmap pre-decoded, zero-cost drawImage */}
        <motion.div
          style={{ scale: videoScale }}
          className="relative flex items-center justify-center z-0"
        >
          <canvas
            ref={canvasRef}
            width={720}
            height={960}
            aria-hidden="true"
            className="h-[60vh] sm:h-[70vh] lg:h-[80vh] w-auto select-none"
            style={{ pointerEvents: 'none' }}
          />
        </motion.div>

        {/* Right cards — one-way: appear and stay */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={rightShown ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={cardTransition}
          className="absolute right-4 sm:right-6 lg:right-[8%] xl:right-[18%] z-10 space-y-3 max-w-[170px] sm:max-w-[210px] lg:max-w-[250px] hidden sm:block"
        >
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#EC7FA9] mb-4 font-medium">
            {t.booking.title}
          </p>
          {RIGHT_CARDS.map(({ label, value }) => (
            <div
              key={label}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-3 lg:p-4 border border-[#FFB8E0]/60"
            >
              <p className="text-[10px] lg:text-xs tracking-widest uppercase text-[#EC7FA9] mb-1">
                {label}
              </p>
              <p className="text-sm lg:text-base font-medium text-[#2B2B2B]">{value}</p>
            </div>
          ))}
          <GlassButton
            size="sm"
            glassColor="rgba(190, 89, 133, 0.30)"
            style={{ '--btn-text-color': 'white' } as React.CSSProperties}
            className="w-full mt-2"
            onClick={() => router.push('/iletisim')}
          >
            {t.nav.bookNow} →
          </GlassButton>
        </motion.div>

        {/* Mobile: bottom strip — one-way */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={leftShown ? { opacity: 1 } : { opacity: 0 }}
          transition={cardTransition}
          className="absolute bottom-6 left-0 right-0 px-4 sm:hidden"
        >
          <div className="flex items-end gap-2 mb-2">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-[#FFB8E0] shrink-0">
              <img src="/frames/frame_200.png" alt="Deniz" className="w-full h-full object-cover object-top" />
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-[14px] rounded-bl-[4px] px-3 py-2 border border-[#FFB8E0]/40">
              <p className="font-script text-base text-[#BE5985]">{t.headSection.greeting}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {RIGHT_CARDS.map(({ label, value }) => (
              <div
                key={label}
                className="shrink-0 bg-white/70 backdrop-blur-sm rounded-xl p-2 border border-[#FFB8E0]/60 min-w-[90px]"
              >
                <p className="text-[8px] tracking-widest uppercase text-[#EC7FA9] mb-0.5">{label}</p>
                <p className="text-[9px] font-medium text-[#2B2B2B] leading-snug">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
