'use client';

import { motion } from 'framer-motion';
import { InstagramLogo, WhatsappLogo, MapPin, Phone } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import ContactForm from '@/components/ContactForm';
import MapEmbed from '@/components/MapEmbed';
import BookingBanner from '@/components/BookingBanner';

export default function IletisimPage() {
  const { t } = useLanguage();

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
      label: 'Telefon',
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
      <section className="pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* MAIN CONTENT */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white/80 rounded-2xl p-6 sm:p-8 border border-[#FFB8E0]/60 shadow-sm shadow-[#EC7FA9]/5"
            >
              <h2 className="font-display text-xl tracking-wider text-[#2B2B2B] mb-6">
                {t.contact.submit.toUpperCase()}
              </h2>
              <ContactForm />
            </motion.div>

            {/* Right: info + map */}
            <div className="space-y-8">
              {/* Contact info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {contactItems.map(({ icon: Icon, label, value, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-3 p-4 bg-white/80 rounded-xl border border-[#FFB8E0]/60 hover:border-[#EC7FA9]/60 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#FFB8E0]/40 flex items-center justify-center shrink-0 group-hover:bg-[#EC7FA9]/20 transition-colors">
                      <Icon size={18} weight="fill" className="text-[#BE5985]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B5A64] mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-[#2B2B2B] group-hover:text-[#EC7FA9] transition-colors truncate">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-xs tracking-[0.15em] uppercase text-[#BE5985] font-medium mb-3">
                  {t.contact.studio}
                </p>
                <MapEmbed />
                <p className="text-xs text-[#6B5A64] mt-2">{t.contact.address}</p>
              </motion.div>

              {/* Direct WhatsApp CTA */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <a
                  href="https://wa.me/905533659319"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-medium py-4 rounded-full hover:bg-[#20BA5A] transition-colors text-sm"
                >
                  <WhatsappLogo size={20} weight="fill" />
                  WhatsApp ile Yaz
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
