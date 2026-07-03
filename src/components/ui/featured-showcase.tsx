'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ShowcaseItem {
  src: string;
  alt: string;
}

interface FeaturedShowcaseProps {
  items: ShowcaseItem[];
  title: ReactNode;
  subtitle: ReactNode;
  footer: ReactNode;
  background?: ReactNode;
  className?: string;
}

// Whole section — title, filmstrip, and footer button — pins as one unit
// (same trick as HeadScrollSection) behind a single shared background while
// the page scrolls through it, panning the strip horizontally, then releases
// back into normal vertical scroll once the last card clears.
export function FeaturedShowcase({
  items,
  title,
  subtitle,
  footer,
  background,
  className,
}: FeaturedShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      setMaxScroll(Math.max(trackRef.current.scrollWidth - viewportRef.current.clientWidth, 0));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [items]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);

  // Extra scroll runway scales with card count so the pan rate feels
  // consistent no matter how many photos are in the strip.
  const runwayVh = 26 * Math.max(items.length - 1, 1);

  return (
    <div
      ref={containerRef}
      className={cn('relative', className)}
      style={{ height: `calc(100svh + ${runwayVh}vh)` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col items-center justify-between pt-[13svh] pb-[9svh] sm:justify-center sm:pt-0 sm:pb-0">
        {background && <div className="absolute inset-0 -z-10">{background}</div>}

        <div className="text-center px-4 pb-5 sm:pb-6 shrink-0">
          <h2 className="font-script text-[clamp(1.7rem,4.2vw,3.5rem)] text-[#BE5985] leading-tight pb-1">
            {title}
          </h2>
          <p className="text-[#6B5A64] text-sm mt-1">{subtitle}</p>
        </div>

        <div ref={viewportRef} className="w-full overflow-hidden flex items-center shrink">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-center gap-4 md:gap-7 px-4 sm:px-6 lg:px-10 will-change-transform"
          >
            {items.map((item, i) => (
              <Link
                key={item.src}
                href="/projeler"
                className="group relative shrink-0 overflow-hidden rounded-2xl w-[68vw] h-[42svh] md:w-[340px] md:h-[54vh] shadow-lg shadow-[#BE5985]/10"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 68vw, 340px"
                  priority={i < 2}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                <span className="absolute left-4 bottom-3 font-display text-3xl md:text-4xl text-white/75 tracking-wider pointer-events-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </motion.div>
        </div>

        <div className="pt-5 sm:pt-6 shrink-0">{footer}</div>
      </div>
    </div>
  );
}
