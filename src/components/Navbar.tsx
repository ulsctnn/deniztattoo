'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { List, X } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Locale } from '@/lib/i18n';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
  { code: 'nl', label: 'NL' },
];

export default function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText =
      'position:absolute;top:20px;left:0;height:1px;width:1px;pointer-events:none;opacity:0;z-index:-1';
    document.body.prepend(sentinel);

    const io = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(sentinel);

    return () => {
      io.disconnect();
      sentinel.remove();
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/hakkimda', label: t.nav.about },
    { href: '/projeler', label: t.nav.projects },
    { href: '/iletisim', label: t.nav.contact },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFEDFA]/95 backdrop-blur-sm shadow-sm shadow-[#EC7FA9]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <Link href="/" aria-label="Deniz Enmutlu Ana Sayfa">
              <Image
                src="/logodeno.png"
                alt="Deniz Enmutlu"
                width={200}
                height={80}
                className="h-16 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Ana Navigasyon">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide transition-colors relative ${
                    isActive(link.href)
                      ? 'text-[#BE5985]'
                      : 'text-[#2B2B2B] hover:text-[#EC7FA9]'
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#EC7FA9]"
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right side: lang switcher + CTA */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Language switcher */}
              <div className="flex items-center gap-1">
                {LOCALES.map((loc, i) => (
                  <span key={loc.code} className="flex items-center">
                    <button
                      onClick={() => setLocale(loc.code)}
                      className={`text-xs font-medium tracking-wider px-1 py-0.5 transition-colors ${
                        locale === loc.code
                          ? 'text-[#BE5985] font-semibold'
                          : 'text-[#6B5A64] hover:text-[#EC7FA9]'
                      }`}
                      aria-label={`Dil: ${loc.label}`}
                      aria-pressed={locale === loc.code}
                    >
                      {loc.label}
                    </button>
                    {i < LOCALES.length - 1 && (
                      <span className="text-[#FFB8E0] text-xs">|</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Book CTA */}
              <GlassButton
                size="sm"
                glassColor="rgba(190, 89, 133, 0.30)"
                style={{ '--btn-text-color': 'white' } as React.CSSProperties}
                onClick={() => window.open('https://wa.me/905533659319', '_blank', 'noopener,noreferrer')}
              >
                {t.nav.bookNow}
              </GlassButton>
            </div>

            {/* Mobile: lang + hamburger */}
            <div className="flex lg:hidden items-center gap-3">
              <div className="flex items-center gap-1">
                {LOCALES.map((loc, i) => (
                  <span key={loc.code} className="flex items-center">
                    <button
                      onClick={() => setLocale(loc.code)}
                      className={`text-xs font-medium px-1 transition-colors ${
                        locale === loc.code
                          ? 'text-[#BE5985] font-semibold'
                          : 'text-[#6B5A64]'
                      }`}
                      aria-label={`Dil: ${loc.label}`}
                    >
                      {loc.label}
                    </button>
                    {i < LOCALES.length - 1 && (
                      <span className="text-[#FFB8E0] text-xs">|</span>
                    )}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-[#2B2B2B] hover:text-[#EC7FA9] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#FFEDFA] flex flex-col pt-20 pb-10 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-6 mt-8" aria-label="Mobil Navigasyon">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className={`block text-4xl font-script transition-colors leading-tight pb-1 ${
                      isActive(link.href)
                        ? 'text-[#BE5985]'
                        : 'text-[#2B2B2B] hover:text-[#EC7FA9]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto">
              <GlassButton
                size="default"
                glassColor="rgba(190, 89, 133, 0.28)"
                style={{ '--btn-text-color': 'white' } as React.CSSProperties}
                className="w-full"
                onClick={() => window.open('https://wa.me/905533659319', '_blank', 'noopener,noreferrer')}
              >
                {t.nav.bookNow}
              </GlassButton>
              <p className="text-center text-sm text-[#6B5A64] mt-4">
                +90 553 365 9319
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
