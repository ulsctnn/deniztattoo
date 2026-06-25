'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Needle, Pencil, Sparkle, ArrowRight } from '@phosphor-icons/react';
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
      {/* HERO */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Main image */}
              <div className="polaroid -rotate-1">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#FFB8E0]/20">
                  <Image
                    src="https://picsum.photos/seed/tattoo-artist-portrait-studio/800/1000"
                    alt="Deniz Enmutlu - Tattoo Artist"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <p className="text-center font-script text-xl text-[#BE5985] mt-3">
                  Deniz Enmutlu
                </p>
              </div>

              {/* Floating accent */}
              <div className="absolute top-4 -right-4 lg:-right-8 bg-[#BE5985] text-white rounded-2xl p-4 shadow-lg max-w-[140px]">
                <p className="font-script text-2xl leading-none">Fine Line</p>
                <p className="text-xs text-white/80 mt-1">& Illustrative</p>
              </div>

              {/* Second image */}
              <div className="polaroid rotate-2 mt-4 ml-auto mr-0 max-w-[200px]">
                <div className="relative aspect-square overflow-hidden bg-[#FFB8E0]/20">
                  <Image
                    src="https://picsum.photos/seed/tattoo-needle-work-closeup/400/400"
                    alt="Tattoo work in progress"
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right: bio */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xs tracking-[0.22em] uppercase text-[#EC7FA9] font-medium"
              >
                {t.about.eyebrow}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-script text-[clamp(3rem,8vw,5.5rem)] text-[#BE5985] leading-tight pb-1"
              >
                {t.about.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-script text-xl text-[#6B5A64] italic"
              >
                {t.about.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4"
              >
                {[t.about.bio1, t.about.bio2, t.about.bio3].map((bio, i) => (
                  <p key={i} className="text-[#6B5A64] leading-relaxed text-sm sm:text-base">
                    {bio}
                  </p>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2 bg-[#BE5985] text-white font-medium px-6 py-3 rounded-full hover:bg-[#EC7FA9] transition-colors text-sm group"
                >
                  {t.nav.contact}
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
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
