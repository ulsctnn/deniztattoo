'use client';

import Link from 'next/link';
import { InstagramLogo, WhatsappLogo, Heart } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#BE5985] text-white mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="font-script text-4xl text-white leading-none block">
                Deniz
              </span>
              <span className="font-display text-base tracking-[0.3em] text-white/80 uppercase">
                Enmutlu
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-[26ch] leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4">
              Navigasyon
            </p>
            <nav className="space-y-3">
              {[
                { href: '/', label: t.nav.home },
                { href: '/hakkimda', label: t.nav.about },
                { href: '/projeler', label: t.nav.projects },
                { href: '/iletisim', label: t.nav.contact },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4">
              {t.nav.contact}
            </p>
            <div className="space-y-3">
              <a
                href="https://wa.me/905533659319"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <WhatsappLogo size={16} weight="fill" />
                +90 553 365 9319
              </a>
              <a
                href="https://www.instagram.com/enmutludeniz.ink/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <InstagramLogo size={16} weight="fill" />
                @enmutludeniz.ink
              </a>
              <p className="text-sm text-white/70">
                Veys Art Tattoo Studio
                <br />
                Antalya, Turkiye
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            &copy; {year} Deniz Enmutlu. {t.footer.rights}
          </p>
          <p className="text-xs text-white/50 flex items-center gap-1">
            {t.footer.madeWith}
            <Heart size={11} weight="fill" className="text-[#FFB8E0]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
