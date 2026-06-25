'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, CalendarDots } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function BookingBanner() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#FFB8E0]/40 border-y border-[#FFB8E0]/60 overflow-hidden">
      {/* Sticker */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[2%] sm:left-[10%] lg:left-[14%] top-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 pointer-events-none"
      >
        <Image src="/duyuru.png" alt="" fill className="object-contain" sizes="112px" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          {/* TR */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 text-center sm:text-left"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#EC7FA9]/20 text-[#BE5985] shrink-0">
              <MapPin size={16} weight="fill" />
            </span>
            <div>
              <p className="text-xs tracking-[0.15em] uppercase text-[#BE5985] font-medium">
                {t.booking.tr}
              </p>
              <p className="text-sm font-medium text-[#2B2B2B] mt-0.5">
                {t.booking.trDates}
              </p>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-8 bg-[#EC7FA9]/30" />

          {/* NL */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 text-center sm:text-left"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#EC7FA9]/20 text-[#BE5985] shrink-0">
              <MapPin size={16} weight="fill" />
            </span>
            <div>
              <p className="text-xs tracking-[0.15em] uppercase text-[#BE5985] font-medium">
                {t.booking.nl}
              </p>
              <p className="text-sm font-medium text-[#2B2B2B] mt-0.5">
                {t.booking.nlDates}
              </p>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-8 bg-[#EC7FA9]/30" />

          {/* Open badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <CalendarDots size={16} weight="fill" className="text-[#BE5985]" />
            <span className="text-sm font-medium text-[#BE5985]">
              {t.booking.open}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#EC7FA9] animate-pulse" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
