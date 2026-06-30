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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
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
              {t.footer.navigation}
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
                  className="block text-sm font-semibold text-[#2B2B2B]/80 hover:text-[#2B2B2B] transition-colors"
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
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.7635863853266!2d30.629778875648704!3d36.8720772722267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c3915fe20701c3%3A0x390381da06825746!2sVeys%20Art%20Tattoo%20Studio!5e0!3m2!1str!2str!4v1782388901149!5m2!1str!2str"
                width="100%"
                height="160"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Veys Art Tattoo Studio"
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2B2B2B]/20 mt-4 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#2B2B2B]/50">
            &copy; {year} Deniz Enmutlu. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
