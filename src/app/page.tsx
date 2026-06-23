'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import BookingBanner from '@/components/BookingBanner';
import ContactForm from '@/components/ContactForm';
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full py-12 lg:py-0">
            {/* Left: text */}
            <div className="order-2 lg:order-1">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs tracking-[0.22em] uppercase text-[#EC7FA9] font-medium mb-4"
              >
                {t.hero.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mb-6"
              >
                <span className="font-script text-[clamp(4rem,12vw,8rem)] text-[#BE5985] leading-[0.9] block pb-1">
                  Deniz
                </span>
                <span className="font-display text-[clamp(2.5rem,8vw,5.5rem)] text-[#2B2B2B] leading-none tracking-[0.05em] block">
                  ENMUTLU
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-[#6B5A64] text-base leading-relaxed max-w-[38ch] mb-8"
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
                  className="flex items-center gap-2 text-[#BE5985] font-medium text-sm hover:text-[#EC7FA9] transition-colors group"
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
                  className="flex items-center gap-1.5 text-xs text-[#6B5A64] hover:text-[#EC7FA9] transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramLogo size={16} weight="fill" />
                  @enmutludeniz.ink
                </a>
                <span className="w-px h-4 bg-[#FFB8E0]" />
                <a
                  href="tel:+905533659319"
                  className="text-xs text-[#6B5A64] hover:text-[#EC7FA9] transition-colors"
                >
                  +90 553 365 9319
                </a>
              </motion.div>
            </div>

            {/* Right: hero image polaroid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Main polaroid */}
                <div className="polaroid rotate-1 max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#FFB8E0]/20">
                    <Image
                      src="https://picsum.photos/seed/tattoo-artist-studio-pink/800/1067"
                      alt="Deniz Enmutlu - Tattoo Artist"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 320px, 420px"
                    />
                  </div>
                  <p className="text-center font-script text-lg text-[#BE5985] mt-2">
                    Deniz Enmutlu
                  </p>
                </div>

                {/* Decorative small polaroid */}
                <div className="polaroid -rotate-3 absolute -bottom-6 -left-10 w-28 sm:w-36 hidden sm:block">
                  <div className="relative aspect-square overflow-hidden bg-[#FFB8E0]/20">
                    <Image
                      src="https://picsum.photos/seed/fineline-detail-closeup/300/300"
                      alt="Fine line tattoo detail"
                      fill
                      className="object-cover"
                      sizes="144px"
                    />
                  </div>
                </div>

                {/* Tag label */}
                <div className="absolute -top-4 -right-4 bg-[#EC7FA9] text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-sm rotate-6">
                  Fine Line
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BOOKING BANNER */}
      <BookingBanner />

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
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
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
            <Link
              href="/projeler"
              className="flex items-center gap-2 text-sm font-medium text-[#BE5985] hover:text-[#EC7FA9] transition-colors group shrink-0"
            >
              {t.featured.viewAll}
              <ArrowRight
                size={15}
                weight="bold"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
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
                {work.size === 'tall' ? (
                  // Tall items: grid row-span height'ı dolduruyor, kendi aspect-ratio'su yok
                  <div className="absolute inset-0">
                    <Image
                      src={work.src}
                      alt={work.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#BE5985]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ) : (
                  // Square/wide items: kendi aspect-ratio'suyla row height'ı belirliyor
                  <div className={`relative w-full ${work.size === 'wide' ? 'aspect-[16/7]' : 'aspect-square'}`}>
                    <Image
                      src={work.src}
                      alt={work.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#BE5985]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                )}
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
