'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { useLanguage } from '@/contexts/LanguageContext';

const FRAME_COUNT = 200;
const CONCURRENCY = 6;

const originalFrames = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/frames/frame_${String(i + 1).padStart(3, '0')}.png`
);

// Mobile: route through Next's image optimizer so each frame ships as a small
// resized/compressed asset instead of the full ~400KB desktop PNG.
function mobileFrameSrc(i: number) {
  return `/_next/image?url=${encodeURIComponent(originalFrames[i])}&w=384&q=65`;
}

// Coarse-to-fine load order: frame 0 first, then a sparse sweep for early
// scrub coverage, then everything else — so the scrub never hits a totally
// empty gap even before all 200 frames finish downloading.
function buildLoadOrder(count: number) {
  const order: number[] = [0];
  const seen = new Set([0]);
  for (let step = 32; step >= 4; step /= 2) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  for (let i = 0; i < count; i++) {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  }
  return order;
}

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
  const bitmapsRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>(Array(FRAME_COUNT).fill(null));

  const [bubble1, setBubble1] = useState(false);
  const [bubble2, setBubble2] = useState(false);
  const [bubble3, setBubble3] = useState(false);
  const [rightShown, setRightShown] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(false);

  const canvasW = isMobile ? 384 : 720;
  const canvasH = isMobile ? 512 : 960;

  // Track viewport tier — mobile frames are fetched pre-optimized/smaller.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cache 2d context whenever canvas dims (mobile/desktop) change
  useEffect(() => {
    if (canvasRef.current) {
      ctxRef.current = canvasRef.current.getContext('2d');
    }
  }, [canvasW, canvasH]);

  // Don't start pulling 200 frames until the section is about to enter view —
  // keeps the hero/nav responsive on first load instead of competing for
  // bandwidth and main-thread time immediately on mount.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '100% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;
    let bmp = bitmapsRef.current[idx];
    // Nearest-loaded fallback so the canvas is never blank mid-scrub while
    // the exact frame is still in flight.
    for (let d = 1; d <= 20 && !bmp; d++) {
      bmp = bitmapsRef.current[idx - d] || bitmapsRef.current[idx + d] || null;
    }
    if (!bmp) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp as CanvasImageSource, 0, 0, canvas.width, canvas.height);
  }, []);

  // Concurrency-limited loader — max 6 in-flight requests, aborts cleanly on
  // unmount/tier change instead of leaving 200 dangling fetches.
  useEffect(() => {
    if (!inView) return;
    bitmapsRef.current = Array(FRAME_COUNT).fill(null);

    const controller = new AbortController();
    const order = buildLoadOrder(FRAME_COUNT);
    let cancelled = false;
    let cursor = 0;

    const loadOne = async (i: number) => {
      const src = isMobile ? mobileFrameSrc(i) : originalFrames[i];
      try {
        const res = await fetch(src, { signal: controller.signal });
        const blob = await res.blob();
        const bmp =
          typeof createImageBitmap !== 'undefined'
            ? await createImageBitmap(blob)
            : await new Promise<HTMLImageElement>((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = URL.createObjectURL(blob);
              });
        if (cancelled) return;
        bitmapsRef.current[i] = bmp;
        if (i === 0) drawFrame(0);
      } catch {
        // aborted or failed — nearest-frame fallback in drawFrame covers the gap
      }
    };

    const worker = async () => {
      while (cursor < order.length && !cancelled) {
        const i = order[cursor++];
        await loadOne(i);
      }
    };

    Promise.all(Array.from({ length: CONCURRENCY }, worker));

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [inView, isMobile, drawFrame]);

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
      <div className="sticky top-0 h-[100svh] flex items-center justify-center overflow-hidden bg-[#FFEDFA]">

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
          className="relative flex items-center justify-center z-0 pb-28 sm:pb-0"
        >
          <canvas
            ref={canvasRef}
            width={canvasW}
            height={canvasH}
            aria-hidden="true"
            className="block h-[52svh] sm:h-[70vh] lg:h-[80vh] w-auto max-w-full select-none"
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

        {/* Mobile: bottom strip — bubbles reveal progressively with scroll, same as desktop */}
        <div className="absolute bottom-4 left-0 right-0 px-4 sm:hidden">
          <div className="flex items-end gap-2 mb-2">
            {bubble1 && (
              <div className="w-7 h-7 rounded-full overflow-hidden bg-[#FFB8E0] shrink-0">
                <img src="/frames/frame_200.png" alt="Deniz" className="w-full h-full object-cover object-top" />
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              {[bubble1, bubble2, bubble3].map((shown, i) =>
                shown ? (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white/80 backdrop-blur-sm rounded-[14px] rounded-bl-[4px] px-3 py-2 border border-[#FFB8E0]/40"
                  >
                    {i === 0 ? (
                      <p className="font-script text-base text-[#BE5985] leading-snug pb-0.5">
                        {BUBBLES[0].text}
                      </p>
                    ) : (
                      <p className="text-xs text-[#2B2B2B] leading-relaxed">{BUBBLES[i].text}</p>
                    )}
                  </motion.div>
                ) : null
              )}
            </div>
          </div>
          <div className="overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none' }}>
            <div className="flex items-center gap-2 w-max mx-auto translate-x-[13px]">
              {[RIGHT_CARDS[1], RIGHT_CARDS[0], RIGHT_CARDS[2]].map(({ label, value }) => {
                const insta = label === 'Instagram';
                return (
                  <div
                    key={label}
                    className={
                      insta
                        ? 'shrink-0 bg-[#EC7FA9] rounded-xl p-2.5 border border-[#BE5985]/40 min-w-[100px] shadow-lg shadow-[#EC7FA9]/40'
                        : 'shrink-0 bg-white/70 backdrop-blur-sm rounded-xl p-2 border border-[#FFB8E0]/60 min-w-[90px]'
                    }
                  >
                    <p className={`text-[8px] tracking-widest uppercase mb-0.5 ${insta ? 'text-white/90' : 'text-[#EC7FA9]'}`}>{label}</p>
                    <p className={`text-[9px] font-medium leading-snug ${insta ? 'text-white' : 'text-[#2B2B2B]'}`}>{value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
