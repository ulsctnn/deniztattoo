'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import BookingBanner from '@/components/BookingBanner';
import ContactForm from '@/components/ContactForm';
import HeadScrollSection from '@/components/HeadScrollSection';
import { FeaturedShowcase, ShowcaseItem } from '@/components/ui/featured-showcase';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { MeshGradient } from '@paper-design/shaders-react';
import { useState, useEffect } from 'react';

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  { src: '/tattoo/IMG_5149.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_5308.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_5227.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_5007.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_4733.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_1185.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_4677.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
  { src: '/tattoo/IMG_4614.JPG.jpeg', alt: 'Tattoo by Deniz Enmutlu' },
];

const HERO_SHADER_COLORS = [
  "#FFEDFA", // en aÃ§Ä±k pembe (bg)
  "#FFB8E0", // soft pembe
  "#F4AECE", // orta pembe
  "#EC7FA9", // accent
  "#BE5985", // koyu pembe
  "#FFD5F0", // krem pembe
];

export default function HomePage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [dims, setDims] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    window.scrollTo(0, 0);
    setMounted(true);
    const measure = () => {
      setDims({ width: window.innerWidth, height: window.innerHeight });
    };
    const t = setTimeout(measure, 100);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t); window.removeEventListener('resize', measure); };
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100dvh] flex flex-col pt-16 overflow-hidden bg-[#1e0e17]">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/hero1.png"
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/denizvid.mp4"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10 pointer-events-none z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center w-full">
          <div className="w-full py-12 lg:py-0">
            {/* Text */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs tracking-[0.22em] uppercase text-[#FFB8E0] font-medium mb-4"
              >
                {t.hero.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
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
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-white/75 text-base leading-relaxed max-w-[38ch] mb-8"
              >
                {t.hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex flex-wrap items-center gap-3"
              >
                <GlassButton
                  size="sm"
                  glassColor="rgba(190, 89, 133, 0.32)"
                  style={{ '--btn-text-color': 'white' } as React.CSSProperties}
                  onClick={() => window.open('https://wa.me/905533659319', '_blank', 'noopener,noreferrer')}
                >
                  <WhatsappLogo size={16} weight="fill" />
                  {t.hero.cta}
                </GlassButton>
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
              <div className="flex items-center gap-4 mt-8">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING BANNER */}
      <BookingBanner />

      {/* 360 HEAD SCROLL */}
      <HeadScrollSection />

      {/* FEATURED WORK â€” swipeable filmstrip, real tattoo photos front and center */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        {/* Shader background */}
        <div className="absolute inset-0 -z-10 bg-[#FFEDFA]">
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
              <div className="absolute inset-0 bg-white/30 pointer-events-none" />
            </>
          )}
        </div>

        {/* Header */}
        <div className="text-center px-4 pb-8 z-10">
          <h2 className="font-script text-[clamp(2rem,5vw,3.5rem)] text-[#BE5985] leading-tight pb-1">
            {t.featured.title}
          </h2>
          <p className="text-[#6B5A64] text-sm mt-1">{t.featured.subtitle}</p>
        </div>

        {/* Gallery */}
        <div className="h-[56svh] md:h-[68vh] z-10 relative">
          <FeaturedShowcase items={SHOWCASE_ITEMS} />
        </div>

        {/* View All button */}
        <div className="text-center pt-8 z-10 relative">
          <GlassButton
            size="sm"
            glassColor="rgba(236, 127, 169, 0.20)"
            style={{ '--btn-text-color': '#BE5985' } as React.CSSProperties}
            onClick={() => router.push('/projeler')}
          >
            {t.featured.viewAll}
            <ArrowRight size={15} weight="bold" />
          </GlassButton>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-6 lg:py-10 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: copy */}
            <div className="pt-4">
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-script text-[clamp(2.5rem,6vw,4rem)] text-[#BE5985] leading-tight mb-6 pb-1"
              >
                {t.contact.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[#6B5A64] text-base leading-relaxed max-w-[36ch] mb-20"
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
              className="relative overflow-hidden rounded-2xl p-6 sm:p-8 border border-[#FFB8E0]/60"
            >
              {/* Shader background */}
              {mounted ? (
                <>
                  <MeshGradient
                    width={700}
                    height={600}
                    colors={HERO_SHADER_COLORS}
                    distortion={0.6}
                    swirl={0.5}
                    speed={0.35}
                    grainMixer={0}
                    grainOverlay={0}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'block' }}
                  />
                  <div className="absolute inset-0 bg-white/25 pointer-events-none" />
                </>
              ) : (
                <div className="absolute inset-0 bg-[#FFEDFA]" />
              )}
              <div className="relative z-10">
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

