'use client';

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface ShowcaseItem {
  src: string;
  alt: string;
}

interface FeaturedShowcaseProps {
  items: ShowcaseItem[];
  className?: string;
}

// Native horizontally-scrollable, snap-to-card filmstrip. Deliberately not
// scroll-jacked/transform-driven — a real swipe/scroll gesture is the most
// reliable interaction on mobile, with zero JS timing dependencies.
export function FeaturedShowcase({ items, className }: FeaturedShowcaseProps) {
  return (
    <div
      className={cn(
        'w-full h-full overflow-x-auto overscroll-x-contain snap-x snap-mandatory flex items-center gap-5 md:gap-8 px-4 sm:px-6 lg:px-10 [&::-webkit-scrollbar]:hidden',
        className
      )}
      style={{ scrollbarWidth: 'none' }}
    >
      {items.map((item, i) => (
        <Link
          key={item.src}
          href="/projeler"
          className={cn(
            'group relative shrink-0 snap-center overflow-hidden rounded-2xl w-[74vw] h-[56svh] md:w-[380px] md:h-[68vh] shadow-lg shadow-[#BE5985]/10',
            i % 2 === 1 ? 'md:translate-y-[3%]' : 'md:-translate-y-[3%]'
          )}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 74vw, 380px"
            priority={i < 2}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          <span className="absolute left-4 bottom-3 font-display text-4xl md:text-5xl text-white/75 tracking-wider pointer-events-none">
            {String(i + 1).padStart(2, '0')}
          </span>
        </Link>
      ))}
      {/* trailing spacer so the last card can reach snap-center */}
      <div className="shrink-0 w-px" aria-hidden="true" />
    </div>
  );
}
