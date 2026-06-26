'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Needle, Pencil, Sparkle, ArrowRight, MapPin } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import BookingBanner from '@/components/BookingBanner';

const PROCESS_ICONS = [Pencil, Needle, Sparkle];

export default function HakkimdaPage() {
  const { t } = useLanguage();

  const styles = [
    { key: 'style1', icon: Needle, label: t.about.style1, desc: t.about.style1Desc },
    { key: 'style2', icon: Pencil, label: t.about.style2, desc: t.about.style2Desc },
    { key: 'style3', icon: Sparkle, label: t.about.style3, desc: t.about.style3Desc },
  ];

  const process = [
    { step: '01', label: t.about.step1, desc: t.about.step1Desc },
    { step: '02', label: t.about.step2, desc: t.about.step2Desc },
    { step: '03', label: t.about.step3, desc: t.about.step3Desc },
  ];

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          HERO — Full-viewport editorial split layout
      ═══════════════════════════════════════════════════ */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-20 pb-12">

        {/* DEPTH 0 — background */}
        <div className="absolute inset-0 bg-[#FFEDFA]" aria-hidden="true" />

        {/* DEPTH 1 — atmospheric glow behind photo cluster */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[55%] h-[90%] rounded-full bg-[#FFB8E0]/25 blur-[90px] pointer-events-none"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
          className="absolute left-[-5%] bottom-[5%] w-[30%] h-[40%] rounded-full bg-[#EC7FA9]/10 blur-[70px] pointer-events-none"
          aria-hidden="true"
        />

        {/* DEPTH 1 — decorative rings */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, delay: 0.2 }}
            className="absolute -top-[10%] -left-[5%] w-[40vw] h-[40vw] rounded-full border border-[#EC7FA9]/8"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, delay: 0.5 }}
            className="absolute -top-[5%] -left-[2%] w-[24vw] h-[24vw] rounded-full border border-[#EC7FA9]/12"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="absolute bottom-[15%] right-[2%] w-[18vw] h-[18vw] rounded-full border border-[#FFB8E0]/30"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">

            {/* ─── LEFT: Typography — DEPTH 4 ─── */}
            <div className="order-2 lg:order-1 relative z-10">

              {/* Eyebrow with line */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex items-center gap-3 mb-5"
              >
                <div className="h-px w-10 bg-[#EC7FA9]" />
                <span className="text-[0.7rem] tracking-[0.28em] uppercase text-[#EC7FA9] font-medium">
                  {t.about.eyebrow}
                </span>
              </motion.div>

              {/* Name — MASSIVE, word-clip entrance */}
              <div className="mb-1">
                <div className="overflow-hidden pb-2">
                  <motion.h1
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                    className="font-script text-[clamp(4.5rem,12vw,9.5rem)] text-[#BE5985] leading-none"
                  >
                    Deniz
                  </motion.h1>
                </div>
                <div className="overflow-hidden pb-2 pl-6 sm:pl-10 lg:pl-14">
                  <motion.h1
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
                    className="font-script text-[clamp(3.5rem,10vw,8rem)] text-[#BE5985] leading-none"
                  >
                    Enmutlu
                  </motion.h1>
                </div>
              </div>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.58, ease: 'easeOut' }}
                className="flex items-center gap-3 my-5 origin-left"
              >
                <div className="h-px w-[80px] bg-gradient-to-r from-[#EC7FA9] to-transparent" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#EC7FA9]" />
                <div className="h-px flex-1 max-w-[40px] bg-gradient-to-r from-[#EC7FA9]/40 to-transparent" />
              </motion.div>

              {/* Subtitle italic */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="font-script text-lg sm:text-xl text-[#6B5A64] italic mb-4"
              >
                {t.about.subtitle}
              </motion.p>

              {/* Bio */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.72 }}
                className="text-[#6B5A64] leading-relaxed text-sm sm:text-base max-w-[48ch] mb-7"
              >
                {t.about.bio1}
              </motion.p>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.78 }}
                className="flex items-center gap-6 mb-8"
              >
                <div>
                  <p className="font-display text-2xl text-[#BE5985] tracking-wider">Fine Line</p>
                  <p className="text-xs text-[#6B5A64] mt-0.5 tracking-wide">& İllüstratif</p>
                </div>
                <div className="w-px h-9 bg-[#FFB8E0]" />
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} weight="fill" className="text-[#EC7FA9]" />
                  <div>
                    <p className="font-display text-2xl text-[#BE5985] tracking-wider">TR · NL</p>
                    <p className="text-xs text-[#6B5A64] mt-0.5 tracking-wide">İki lokasyon</p>
                  </div>
                </div>
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.88 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2 bg-[#BE5985] text-white font-medium px-7 py-3 rounded-full hover:bg-[#EC7FA9] transition-colors text-sm group shadow-md shadow-[#BE5985]/20"
                >
                  {t.nav.bookNow}
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
                <Link
                  href="/projeler"
                  className="text-sm text-[#BE5985] font-medium hover:text-[#EC7FA9] transition-colors underline-offset-4 hover:underline"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </motion.div>
            </div>

            {/* ─── RIGHT: Photo cluster — DEPTH 2-3 ─── */}
            <div className="order-1 lg:order-2 relative h-[380px] sm:h-[480px] lg:h-[600px]">

              {/* Subtle glow behind cluster */}
              <div
                className="absolute inset-[8%] rounded-full bg-[#FFB8E0]/30 blur-[50px] pointer-events-none"
                aria-hidden="true"
              />

              {/* Card A — back layer, top-right, rotate +5° */}
              <motion.div
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 5 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="absolute top-0 right-[2%] w-[42%] rounded-2xl overflow-hidden shadow-xl"
                style={{ transformOrigin: 'bottom right' }}
                aria-hidden="true"
              >
                <div className="relative w-full aspect-[3/4] bg-[#FFB8E0]/20">
                  <Image
                    src="/tattoo/IMG_4513.JPG.jpeg"
                    alt=""
                    fill
                    className="object-cover"
                    sizes="220px"
                  />
                </div>
              </motion.div>

              {/* Card B — back layer, bottom-left, rotate -5° */}
              <motion.div
                initial={{ opacity: 0, x: -40, rotate: -5 }}
                animate={{ opacity: 1, x: 0, rotate: -5 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
                className="absolute bottom-0 left-[2%] w-[38%] rounded-2xl overflow-hidden shadow-xl"
                style={{ transformOrigin: 'bottom left' }}
                aria-hidden="true"
              >
                <div className="relative w-full aspect-[3/4] bg-[#FFB8E0]/20">
                  <Image
                    src="/tattoo/IMG_4677.JPG.jpeg"
                    alt=""
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </motion.div>

              {/* Card C — front/hero card, center, polaroid style, rotate -2° */}
              <motion.div
                initial={{ opacity: 0, y: 40, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.62 }}
                className="absolute top-[8%] left-[18%] lg:left-[14%] w-[54%] shadow-2xl"
                style={{ transformOrigin: 'center center' }}
              >
                <div className="bg-white p-2.5 pb-9 rounded-sm shadow-lg">
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#FFB8E0]/20">
                    <Image
                      src="/tattoo/IMG_4733.JPG.jpeg"
                      alt="Deniz Enmutlu — fine line tattoo çalışması"
                      fill
                      className="object-cover"
                      sizes="280px"
                    />
                  </div>
                  <p className="text-center font-script text-base text-[#BE5985] mt-1 pb-1">
                    fine line
                  </p>
                </div>
              </motion.div>

              {/* Floating location badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: 10 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
                className="absolute bottom-[8%] right-[-2%] lg:right-[-4%] bg-[#BE5985] text-white rounded-2xl px-4 py-3 shadow-lg shadow-[#BE5985]/30"
                aria-hidden="true"
              >
                <p className="font-script text-xl leading-none">Antalya</p>
                <p className="text-[0.65rem] text-white/80 mt-1 tracking-wide">& Amsterdam</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none"
          aria-hidden="true"
        >
          <span className="text-[0.6rem] tracking-[0.2em] uppercase text-[#EC7FA9]/50">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-7 bg-gradient-to-b from-[#EC7FA9]/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* BOOKING BANNER */}
      <BookingBanner />

      {/* SPECIALTIES */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-script text-[clamp(2.2rem,5vw,3.5rem)] text-[#BE5985] leading-tight mb-10 pb-1"
          >
            {t.about.styleTitle}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {styles.map(({ key, icon: Icon, label, desc }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white/80 rounded-2xl p-6 border border-[#FFB8E0]/60 hover:border-[#EC7FA9]/60 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFB8E0]/40 flex items-center justify-center mb-4 group-hover:bg-[#EC7FA9]/20 transition-colors">
                  <Icon size={20} weight="duotone" className="text-[#BE5985]" />
                </div>
                <h3 className="font-display text-xl tracking-wider text-[#2B2B2B] mb-2">
                  {label}
                </h3>
                <p className="text-sm text-[#6B5A64] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 lg:py-28 bg-[#FFB8E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-script text-[clamp(2.2rem,5vw,3.5rem)] text-[#BE5985] leading-tight mb-12 pb-1"
          >
            {t.about.processTitle}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {process.map(({ step, label, desc }, i) => {
              const Icon = PROCESS_ICONS[i];
              return (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="flex gap-4"
                >
                  <div className="shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#BE5985]/20 flex items-center justify-center">
                      <Icon size={18} weight="duotone" className="text-[#BE5985]" />
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-3xl text-[#BE5985]/40 leading-none mb-1">
                      {step}
                    </p>
                    <h3 className="font-display text-xl tracking-wider text-[#2B2B2B] mb-2">
                      {label}
                    </h3>
                    <p className="text-sm text-[#6B5A64] leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-script text-[clamp(2.5rem,7vw,4.5rem)] text-[#BE5985] leading-tight mb-6 pb-1"
          >
            {t.contact.title}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2 bg-[#BE5985] text-white font-medium px-8 py-4 rounded-full hover:bg-[#EC7FA9] transition-colors text-sm group"
            >
              {t.nav.bookNow}
              <ArrowRight
                size={15}
                weight="bold"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
