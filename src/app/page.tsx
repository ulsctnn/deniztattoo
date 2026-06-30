'use client';

import { motion, useScroll } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import BookingBanner from '@/components/BookingBanner';
import ContactForm from '@/components/ContactForm';
import HeadScrollSection from '@/components/HeadScrollSection';
import { CircularGallery, GalleryItem } from '@/components/ui/circular-gallery';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { MeshGradient } from '@paper-design/shaders-react';
import { useState, useEffect, useRef } from 'react';

const GALLERY_ITEMS: GalleryItem[] = [
  { photo: { url: '/tattoo/IMG_5149.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_5308.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_5227.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_5007.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_4733.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_1185.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_4677.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
  { photo: { url: '/tattoo/IMG_4614.JPG.jpeg', text: 'Tattoo by Deniz Enmutlu' } },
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
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [dims, setDims] = useState({ width: 1920, height: 1080 });
  const portfolioRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: galleryProgress } = useScroll({
    target: portfolioRef as React.RefObject<HTMLElement>,
    offset: ['start start', 'end end'],
  });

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

      {/* FEATURED WORK — Circular Gallery */}
      <section ref={portfolioRef} className="relative" style={{ height: '225vh' }}>
        <div className="sticky top-0 h-screen overflow-hidden relative flex flex-col">
          {/* Shader background */}
          <div className="absolute inset-0 -z-10">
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
          <div className="text-center px-4 pt-20 pb-2 z-10 shrink-0">
            <h2 className="font-script text-[clamp(2rem,5vw,3.5rem)] text-[#BE5985] leading-tight pb-1">
              {t.featured.title}
            </h2>
            <p className="text-[#6B5A64] text-sm mt-1">{t.featured.subtitle}</p>
          </div>

          {/* Gallery */}
          <div className="flex-1 min-h-0 z-10">
            <CircularGallery
              items={GALLERY_ITEMS}
              radius={320}
              autoRotateSpeed={0.015}
              scrollProgress={galleryProgress}
              className="w-full h-full"
            />
          </div>

          {/* View All button */}
          <div className="text-center pb-6 z-10 shrink-0">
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
