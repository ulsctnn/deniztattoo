'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Needle, Pencil, Sparkle, ArrowRight, MapPin } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import BookingBanner from '@/components/BookingBanner';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';
import { MeshGradient } from '@paper-design/shaders-react';

const PROCESS_ICONS = [Pencil, Needle, Sparkle];

const SHADER_COLORS = [
  "#FFEDFA",
  "#FFB8E0",
  "#F4AECE",
  "#EC7FA9",
  "#BE5985",
  "#FFD5F0",
];

export default function HakkimdaPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [dims, setDims] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    setMounted(true);
    const measure = () => setDims({ width: window.innerWidth, height: window.innerHeight });
    const id = setTimeout(measure, 100);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(id); window.removeEventListener('resize', measure); };
  }, []);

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
      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          HERO â€” Full-viewport editorial split layout
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section className="relative min-h-[90svh] flex items-end overflow-hidden">

        {/* DEPTH 0 â€” shader background */}
        <div className="absolute inset-0" aria-hidden="true">
          {mounted ? (
            <MeshGradient
              width={dims.width}
              height={dims.height}
              colors={SHADER_COLORS}
              distortion={0.6}
              swirl={0.5}
              speed={0.35}
              grainMixer={0}
              grainOverlay={0}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            />
          ) : (
            <div className="absolute inset-0 bg-[#FFEDFA]" />
          )}
        </div>

        {/* DEPTH 1 â€” ambient glow */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
          className="absolute left-[-5%] bottom-[5%] w-[30%] h-[40%] rounded-full bg-[#EC7FA9]/10 blur-[70px] pointer-events-none"
          aria-hidden="true"
        />

        {/* DEPTH 1 â€” decorative rings */}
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
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="absolute bottom-[15%] right-[2%] w-[18vw] h-[18vw] rounded-full border border-[#FFB8E0]/30"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-end w-full">

            {/* â”€â”€â”€ LEFT: Typography â€” DEPTH 4 â”€â”€â”€ */}
            <div className="relative z-10 pb-10 pt-24 lg:pt-0">

              {/* Eyebrow with line */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex items-center gap-3 mb-3"
              >
                <div className="h-px w-10 bg-[#EC7FA9]" />
                <span className="text-[0.7rem] tracking-[0.28em] uppercase text-[#EC7FA9] font-medium">
                  {t.about.eyebrow}
                </span>
              </motion.div>

              {/* Name â€” MASSIVE, word-clip entrance */}
              <div className="mb-1">
                <div className="pb-2">
                  <motion.h1
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                    className="font-script text-[clamp(3.2rem,8vw,6.5rem)] text-[#BE5985] leading-none"
                  >
                    Deniz
                  </motion.h1>
                </div>
                <div className="pb-2 pl-6 sm:pl-10 lg:pl-14">
                  <motion.h1
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
                    className="font-script text-[clamp(2.6rem,6.5vw,5.2rem)] text-[#BE5985] leading-none"
                  >
                    Enmutlu
                  </motion.h1>
                </div>
              </div>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.58, ease: 'easeOut' }}
                className="flex items-center gap-3 my-3 origin-left"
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
                className="font-script text-base sm:text-lg text-[#6B5A64] italic mb-2"
              >
                {t.about.subtitle}
              </motion.p>

              {/* Bio */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.72 }}
                className="text-[#6B5A64] leading-relaxed text-sm max-w-[48ch] mb-4"
              >
                {t.about.bio1}
              </motion.p>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.78 }}
                className="flex items-center gap-6 mb-5"
              >
                <div>
                  <p className="font-display text-2xl text-[#BE5985] tracking-wider">Fine Line</p>
                  <p className="text-xs text-[#6B5A64] mt-0.5 tracking-wide">{t.about.illustrativeSubtitle}</p>
                </div>
                <div className="w-px h-9 bg-[#FFB8E0]" />
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} weight="fill" className="text-[#EC7FA9]" />
                  <div>
                    <p className="font-display text-2xl text-[#BE5985] tracking-wider">TR Â· NL</p>
                    <p className="text-xs text-[#6B5A64] mt-0.5 tracking-wide">{t.about.twoLocations}</p>
                  </div>
                </div>
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.88 }}
                className="flex flex-wrap items-center gap-3"
              >
                <GlassButton
                  size="sm"
                  glassColor="rgba(190, 89, 133, 0.32)"
                  style={{ '--btn-text-color': 'white' } as React.CSSProperties}
                  onClick={() => router.push('/iletisim')}
                >
                  {t.nav.bookNow}
                </GlassButton>
                <Link
                  href="/projeler"
                  className="flex items-center gap-2 text-[#BE5985] font-medium text-sm hover:text-[#EC7FA9] transition-colors group"
                >
                  {t.hero.ctaSecondary}
                  <ArrowRight size={15} weight="bold" className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            {/* â”€â”€â”€ RIGHT: Photo sticker â”€â”€â”€ */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="relative hidden lg:flex justify-center items-end h-full pt-20"
            >
              <Image
                src="/hakkimda2.png"
                alt="Deniz Enmutlu"
                width={900}
                height={1350}
                className="object-contain object-bottom w-full max-h-full scale-125 origin-bottom"
                sizes="55vw"
                priority
              />
            </motion.div>
          </div>

          {/* Mobile/tablet: photo below the text, bottom-anchored */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="relative lg:hidden mt-4 h-[38svh] flex justify-center"
          >
            <Image
              src="/hakkimda2.png"
              alt="Deniz Enmutlu"
              width={900}
              height={1350}
              className="object-contain object-bottom h-full w-auto max-w-full"
              sizes="80vw"
            />
          </motion.div>
        </div>

      </section>

      {/* BOOKING BANNER */}
      <BookingBanner />

      {/* SPECIALTIES */}
      <section className="py-14 sm:py-20 lg:py-28">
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
      <section className="py-14 sm:py-20 lg:py-28 bg-[#FFB8E0]">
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {process.map(({ step, label, desc }, i) => {
              const Icon = PROCESS_ICONS[i];
              return (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="bg-white rounded-2xl p-6 border border-white/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FFB8E0]/40 flex items-center justify-center group-hover:bg-[#EC7FA9]/20 transition-colors">
                      <Icon size={18} weight="duotone" className="text-[#BE5985]" />
                    </div>
                    <p className="font-display text-3xl text-[#BE5985]/30 leading-none">
                      {step}
                    </p>
                  </div>
                  <h3 className="font-display text-xl tracking-wider text-[#2B2B2B] mb-2">
                    {label}
                  </h3>
                  <p className="text-sm text-[#6B5A64] leading-relaxed">{desc}</p>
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
            <GlassButton
              size="sm"
              glassColor="rgba(190, 89, 133, 0.32)"
              style={{ '--btn-text-color': 'white' } as React.CSSProperties}
              onClick={() => router.push('/iletisim')}
            >
              {t.nav.bookNow}
            </GlassButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}

