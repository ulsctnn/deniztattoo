'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { InstagramLogo, WhatsappLogo, MapPin, Phone, CalendarDots } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import MapEmbed from '@/components/MapEmbed';
import BookingBanner from '@/components/BookingBanner';
import { MeshGradient } from '@paper-design/shaders-react';

const SHADER_COLORS = [
  "#FFEDFA",
  "#FFB8E0",
  "#F4AECE",
  "#EC7FA9",
  "#BE5985",
  "#FFD5F0",
];

export default function IletisimPage() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [headerDims, setHeaderDims] = useState({ width: 1920, height: 400 });
  const headerRef = useRef<HTMLElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const applyCrop = useCallback(() => {
    const v = videoRef.current;
    const s = sectionRef.current;
    if (!v || !s) return;
    // Desktop: JS-cropped full-bleed video. Mobile: fixed-height banner via CSS only.
    if (window.innerWidth < 1024 || !v.videoWidth) {
      s.style.height = '';
      return;
    }
    const renderedH = s.offsetWidth * (v.videoHeight / v.videoWidth);
    s.style.height = `${renderedH * 0.6}px`;
  }, []);

  useEffect(() => {
    setMounted(true);
    const measure = () => {
      const h = headerRef.current;
      if (h) setHeaderDims({ width: h.offsetWidth, height: h.scrollHeight });
    };
    const timer = setTimeout(measure, 100);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(timer); window.removeEventListener('resize', measure); };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      if (v.readyState >= 1) applyCrop();
      v.addEventListener('loadedmetadata', applyCrop);
      v.addEventListener('loadeddata', applyCrop);
    }
    const ro = new ResizeObserver(applyCrop);
    if (sectionRef.current) ro.observe(sectionRef.current);
    return () => {
      v?.removeEventListener('loadedmetadata', applyCrop);
      v?.removeEventListener('loadeddata', applyCrop);
      ro.disconnect();
    };
  }, [applyCrop]);

  const contactItems = [
    {
      icon: WhatsappLogo,
      label: 'WhatsApp',
      value: '+90 553 365 9319',
      href: 'https://wa.me/905533659319',
      external: true,
    },
    {
      icon: Phone,
      label: t.contact.phoneLabel,
      value: '+90 553 365 9319',
      href: 'tel:+905533659319',
      external: false,
    },
    {
      icon: InstagramLogo,
      label: 'Instagram',
      value: '@enmutludeniz.ink',
      href: 'https://www.instagram.com/enmutludeniz.ink/',
      external: true,
    },
    {
      icon: MapPin,
      label: 'Studio',
      value: 'Veys Art Tattoo Studio, Antalya',
      href: 'https://maps.google.com/?q=Veys+Art+Tattoo+Studio+Antalya',
      external: true,
    },
  ];

  return (
    <>
      {/* HEADER */}
      <section ref={headerRef} className="relative pt-28 pb-12 lg:pt-36 lg:pb-16 overflow-hidden bg-[#FFEDFA]">
        {mounted && (
          <>
            <MeshGradient
              width={headerDims.width}
              height={headerDims.height}
              colors={SHADER_COLORS}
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.22em] uppercase text-[#EC7FA9] font-medium mb-3"
          >
            {t.contact.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-script text-[clamp(3rem,10vw,6rem)] text-[#BE5985] leading-tight pb-1"
          >
            {t.contact.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#6B5A64] text-base mt-2 max-w-[42ch]"
          >
            {t.contact.subtitle}
          </motion.p>
        </div>
      </section>

      {/* BOOKING BANNER */}
      <BookingBanner />

      {/* MAIN CONTENT â€” one tree: mobile-first, lg: switches to full-bleed video overlay */}
      <section className="relative overflow-hidden">
        <div ref={sectionRef} className="relative overflow-hidden">
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              className="w-full block h-auto lg:object-fill lg:-translate-y-[20%]"
              src="/contact.mp4"
            />

            {/* Mobile-only booking info overlaid on the video, right side */}
            <div className="absolute inset-0 sm:hidden flex flex-col items-end justify-center gap-1.5 pr-4 pt-24 pointer-events-none">
              <div className="flex items-center gap-1.5 bg-black/35 backdrop-blur-sm rounded-full pl-2 pr-3 py-1">
                <MapPin size={11} weight="fill" className="text-white shrink-0" />
                <div className="leading-none text-right">
                  <p className="text-[9px] tracking-[0.12em] uppercase text-white/80 font-medium">
                    {t.booking.tr}
                  </p>
                  <p className="text-[11px] font-semibold text-white mt-0.5">
                    {t.booking.trDates}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-black/35 backdrop-blur-sm rounded-full pl-2 pr-3 py-1">
                <MapPin size={11} weight="fill" className="text-white shrink-0" />
                <div className="leading-none text-right">
                  <p className="text-[9px] tracking-[0.12em] uppercase text-white/80 font-medium">
                    {t.booking.nl}
                  </p>
                  <p className="text-[11px] font-semibold text-white mt-0.5">
                    {t.booking.nlDates}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-black/35 backdrop-blur-sm rounded-full px-3 py-1">
                <CalendarDots size={11} weight="fill" className="text-[#FFB8E0]" />
                <span className="text-[11px] font-semibold text-white">{t.booking.open}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#EC7FA9] animate-pulse" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="px-4 py-6 lg:px-0 lg:py-0 lg:absolute lg:inset-0 lg:z-10 lg:flex lg:items-center lg:justify-end lg:pr-8 xl:pr-16">
            <div className="space-y-4 lg:w-full lg:max-w-md">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="grid grid-cols-2 gap-3"
              >
                {contactItems.map(({ icon: Icon, label, value, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-3 p-3 bg-white/80 rounded-xl border border-[#FFB8E0]/60 hover:border-[#EC7FA9]/60 active:border-[#EC7FA9]/60 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FFB8E0]/40 flex items-center justify-center shrink-0 group-hover:bg-[#EC7FA9]/20 transition-colors">
                      <Icon size={16} weight="fill" className="text-[#BE5985]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B5A64] mb-0.5">{label}</p>
                      <p className="text-xs font-medium text-[#2B2B2B] group-hover:text-[#EC7FA9] transition-colors truncate">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.18 }}
              >
                <p className="text-xs tracking-[0.15em] uppercase text-[#BE5985] font-medium mb-2">
                  {t.contact.studio}
                </p>
                <MapEmbed />
                <p className="text-xs text-[#6B5A64] mt-1">{t.contact.address}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.26 }}
              >
                <a
                  href="https://wa.me/905533659319"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-medium py-3 rounded-full hover:bg-[#20BA5A] active:bg-[#20BA5A] transition-colors text-sm"
                >
                  <WhatsappLogo size={18} weight="fill" />
                  {t.contact.whatsappCta}
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

