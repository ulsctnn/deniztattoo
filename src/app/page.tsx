'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import BookingBanner from '@/components/BookingBanner';
import ContactForm from '@/components/ContactForm';
import HeadScrollSection from '@/components/HeadScrollSection';
import { MeshGradient } from '@paper-design/shaders-react';
import { useState, useEffect, useRef } from 'react';

const FEATURED_WORKS = [
  {
    id: 1,
    src: 'https://picsum.photos/seed/fineline-rose-tattoo/600/750',
    alt: 'Fine line rose tattoo',
    size: 'tall',
  },
  {
    id: 2,
    src: 'https://picsum.photos/seed/minimal-butterfly-ink/500/500',
    alt: 'Minimal butterfly tattoo',
    size: 'square',
  },
  {
    id: 3,
    src: 'https://picsum.photos/seed/illustrative-moon-tattoo/500/600',
    alt: 'Illustrative moon tattoo',
    size: 'medium',
  },
  {
    id: 4,
    src: 'https://picsum.photos/seed/linework-botanical-tattoo/600/600',
    alt: 'Botanical linework tattoo',
    size: 'square',
  },
  {
    id: 5,
    src: 'https://picsum.photos/seed/delicate-floral-fineline/500/750',
    alt: 'Delicate floral fine line tattoo',
    size: 'tall',
  },
  {
    id: 6,
    src: 'https://picsum.photos/seed/geometric-minimal-tattoo/600/500',
    alt: 'Geometric minimal tattoo',
    size: 'wide',
  },
];

const HERO_SHADER_COLORS = [
  "#FFEDFA", // en açık pembe (bg)
  "#FFB8E0", // soft pembe
  "#F4AECE", // orta pembe
  "#EC7FA9", // accent
  "#BE5985", // koyu pembe
  "#FFD5F0", // krem pembe
];

export default function HomePage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [dims, setDims] = useState({ width: 1920, height: 1080 });
  const portfolioRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
    const measure = () => {
      const section = portfolioRef.current;
      if (!section) return;
      setDims({ width: section.offsetWidth, height: section.scrollHeight });
    };
    // Layout settle sonrası ölç
    const t = setTimeout(measure, 100);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t); window.removeEventListener('resize', measure); };
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100dvh] flex flex-col pt-16 overflow-hidden">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-10"
          src="/denizvid.mp4"
        />
        {/* Gradient overlay: sol tarafı karartır, sağda video açık kalır */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center w-full">
          <div className="w-full py-12 lg:py-0">
            {/* Text */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs tracking-[0.22em] uppercase text-[#FFB8E0] font-medium mb-4"
              >
                {t.hero.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mb-6"
              >
                <span className="font-script text-[clamp(4rem,12vw,8rem)] text-[#FFB8E0] leading-[0.9] block pb-1">
                  Deniz
                </span>
                <span className="font-display text-[clamp(2.5rem,8vw,5.5rem)] text-white leading-none tracking-[0.05em] block">
                  ENMUTLU
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-white/75 text-base leading-relaxed max-w-[38ch] mb-8"
              >
                {t.hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-wrap items-center gap-3"
              >
                <a
                  href="https://wa.me/905533659319"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#BE5985] text-white font-medium px-6 py-3 rounded-full hover:bg-[#EC7FA9] transition-colors active:scale-[0.98] text-sm"
                >
                  <WhatsappLogo size={16} weight="fill" />
                  {t.hero.cta}
                </a>
                <Link
                  href="/projeler"
                  className="flex items-center gap-2 text-white font-medium text-sm hover:text-[#FFB8E0] transition-colors group"
                >
                  {t.hero.ctaSecondary}
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-4 mt-8"
              >
                <a
                  href="https://www.instagram.com/enmutludeniz.ink/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-white/70 hover:text-[#FFB8E0] transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramLogo size={16} weight="fill" />
                  @enmutludeniz.ink
                </a>
                <span className="w-px h-4 bg-white/30" />
                <a
                  href="tel:+905533659319"
                  className="text-xs text-white/70 hover:text-[#FFB8E0] transition-colors"
                >
                  +90 553 365 9319
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING BANNER */}
      <BookingBanner />

      {/* 360 HEAD SCROLL */}
      <HeadScrollSection />

      {/* FEATURED WORK */}
      <section ref={portfolioRef} className="relative py-20 lg:py-28 overflow-hidden">
        {/* Shader background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {mounted && (
            <>
              <MeshGradient
                width={dims.width}
                height={dims.height}
                colors={HERO_SHADER_COLORS}
                distortion={0.6}
                swirl={0.5}
                speed={0.35}
                grainMixer={0}
                grainOverlay={0}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'block' }}
              />
              <div className="absolute inset-0 bg-white/35 pointer-events-none" />
            </>
          )}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-script text-[clamp(2.5rem,6vw,4rem)] text-[#BE5985] leading-tight pb-1"
            >
              {t.featured.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#6B5A64] text-sm mt-1"
            >
              {t.featured.subtitle}
            </motion.p>
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
            {FEATURED_WORKS.map((work, i) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`group relative overflow-hidden rounded-2xl bg-[#FFB8E0]/20 ${
                  work.size === 'tall'
                    ? 'row-span-2'
                    : work.size === 'wide'
                    ? 'col-span-2'
                    : ''
                }`}
              >
                <div className={`relative w-full ${
                  work.size === 'tall' ? 'aspect-[3/5]' :
                  work.size === 'wide' ? 'aspect-[16/7]' : 'aspect-square'
                }`}>
                  <Image
                    src={work.src}
                    alt={work.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#BE5985]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/projeler"
              className="inline-flex items-center gap-2 border border-[#BE5985] text-[#BE5985] font-medium px-8 py-3 rounded-full hover:bg-[#BE5985] hover:text-white transition-colors text-sm"
            >
              {t.featured.viewAll}
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 lg:py-28 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: copy */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-script text-[clamp(2.5rem,6vw,4rem)] text-[#BE5985] leading-tight mb-4 pb-1"
              >
                {t.contact.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[#6B5A64] text-base leading-relaxed max-w-[36ch] mb-8"
              >
                {t.contact.subtitle}
              </motion.p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <WhatsappLogo size={20} weight="fill" className="text-[#EC7FA9] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs tracking-wide text-[#6B5A64] mb-0.5">WhatsApp</p>
                    <a
                      href="https://wa.me/905533659319"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#2B2B2B] hover:text-[#EC7FA9] transition-colors"
                    >
                      +90 553 365 9319
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <InstagramLogo size={20} weight="fill" className="text-[#EC7FA9] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs tracking-wide text-[#6B5A64] mb-0.5">Instagram</p>
                    <a
                      href="https://www.instagram.com/enmutludeniz.ink/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#2B2B2B] hover:text-[#EC7FA9] transition-colors"
                    >
                      @enmutludeniz.ink
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-[#FFEDFA] rounded-2xl p-6 sm:p-8 border border-[#FFB8E0]/60"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
