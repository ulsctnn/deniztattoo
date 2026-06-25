'use client';

import Link from 'next/link';
import Image from 'next/image';
import { InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FFB8E0] text-[#2B2B2B] mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <Image
                src="/logodeno.png"
                alt="Deniz Enmutlu"
                width={160}
                height={64}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#2B2B2B]/70 max-w-[26ch] leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#2B2B2B]/50 mb-4">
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
                  className="block text-sm text-[#2B2B2B]/80 hover:text-[#2B2B2B] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#2B2B2B]/50 mb-4">
              {t.nav.contact}
            </p>
            <div className="space-y-3">
              <a
                href="https://wa.me/905533659319"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#2B2B2B]/80 hover:text-[#2B2B2B] transition-colors"
              >
                <WhatsappLogo size={16} weight="fill" />
                +90 553 365 9319
              </a>
              <a
                href="https://www.instagram.com/enmutludeniz.ink/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#2B2B2B]/80 hover:text-[#2B2B2B] transition-colors"
              >
                <InstagramLogo size={16} weight="fill" />
                @enmutludeniz.ink
              </a>
              <p className="text-sm text-[#2B2B2B]/70">
                Veys Art Tattoo Studio
                <br />
                Antalya, Turkiye
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2B2B2B]/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#2B2B2B]/50">
            &copy; {year} Deniz Enmutlu. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
