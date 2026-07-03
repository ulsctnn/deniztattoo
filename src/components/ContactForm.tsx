'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperPlaneTilt, CheckCircle, CaretDown } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';
import DateWheelPicker, { WheelDate } from './DateWheelPicker';
import { GlassButton } from '@/components/ui/apple-tahoe-liquid-glass-button';

type AppointmentType = 'tattoo' | 'consultation';

interface FormState {
  name: string;
  contact: string;
  idea: string;
  country: string;
}

const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

function todayDate(): WheelDate {
  const d = new Date();
  return { day: d.getDate(), month: d.getMonth() + 1, year: d.getFullYear() };
}

export default function ContactForm() {
  const { t, locale } = useLanguage();

  const COUNTRIES = [
    { value: 'TR', label: t.contact.countries.TR },
    { value: 'NL', label: t.contact.countries.NL },
    { value: 'DE', label: t.contact.countries.DE },
    { value: 'BE', label: t.contact.countries.BE },
    { value: 'GB', label: t.contact.countries.GB },
    { value: 'OTHER', label: t.contact.countries.OTHER },
  ];
  const [form, setForm] = useState<FormState>({ name: '', contact: '', idea: '', country: '' });
  const [appointmentType, setAppointmentType] = useState<AppointmentType>('tattoo');
  const [date, setDate] = useState<WheelDate>(todayDate());
  const [showPicker, setShowPicker] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = t.contact.required;
    if (!form.idea.trim()) e.idea = t.contact.required;
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const countryLabel = COUNTRIES.find((c) => c.value === form.country)?.label ?? '';
    const countryName = countryLabel.replace(/[\u{1F000}-\u{1FFFF}☀-➿️]/gu, '').trim();
    const dateStr = `${date.day} ${TR_MONTHS[date.month - 1]} ${date.year}`;

    const appointmentLabel = appointmentType === 'tattoo' ? t.contact.appointmentTattoo : t.contact.appointmentConsultation;

    const message = [
      'Merhaba Deniz!',
      '',
      `Randevu Türü: ${appointmentLabel}`,
      `Ad: ${form.name}`,
      form.contact ? `İletişim: ${form.contact}` : '',
      countryName ? `Ülke: ${countryName}` : '',
      `Tercih ettiğim tarih: ${dateStr}`,
      '',
      'Dövme fikrim:',
      form.idea,
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/905533659319?text=${encodeURIComponent(message)}`;
    // Open synchronously within the click's user-gesture context — a delayed
    // window.open (e.g. via setTimeout) gets popup-blocked on iOS Safari.
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const inputBase =
    'w-full px-4 py-3 bg-white border rounded-xl text-sm text-[#2B2B2B] placeholder:text-[#6B5A64]/60 focus:outline-none focus:ring-2 focus:ring-[#EC7FA9]/50 focus:border-[#EC7FA9] transition-all';

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-12 gap-4"
          >
            <CheckCircle size={48} weight="fill" className="text-[#EC7FA9]" />
            <h3 className="font-script text-3xl text-[#BE5985]">{t.contact.successTitle}</h3>
            <p className="text-[#6B5A64] text-sm">{t.contact.successText}</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <p className="text-xs font-medium text-[#6B5A64] mb-2 ml-1">{t.contact.appointmentTypeLabel}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['tattoo', 'consultation'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setAppointmentType(type)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                      appointmentType === type
                        ? 'bg-[#EC7FA9] border-[#EC7FA9] text-white shadow-sm'
                        : 'bg-white border-[#FFB8E0] text-[#6B5A64] hover:border-[#EC7FA9]'
                    }`}
                  >
                    {type === 'tattoo' ? t.contact.appointmentTattoo : t.contact.appointmentConsultation}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <input
                type="text"
                value={form.name}
                onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); setErrors((er) => ({ ...er, name: undefined })); }}
                placeholder={t.contact.namePlaceholder}
                className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-[#FFB8E0]'}`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
            </div>

            <div>
              <input
                type="text"
                value={form.contact}
                onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                placeholder={t.contact.emailPlaceholder}
                className={`${inputBase} border-[#FFB8E0]`}
              />
            </div>

            <div className="relative">
              <select
                value={form.country}
                onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                className={`${inputBase} border-[#FFB8E0] appearance-none cursor-pointer pr-10`}
              >
                <option value="" disabled>{t.contact.countryPlaceholder}</option>
                {COUNTRIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              <CaretDown
                size={14}
                weight="bold"
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6B5A64]/60"
              />
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowPicker((v) => !v)}
                className={`${inputBase} border-[#FFB8E0] text-left flex items-center justify-between`}
              >
                <span className={date ? 'text-[#2B2B2B]' : 'text-[#6B5A64]/60'}>
                  📅 {new Date(date.year, date.month - 1, date.day).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <span className="text-[#6B5A64]/50 text-xs">{showPicker ? '▲' : '▼'}</span>
              </button>
              <AnimatePresence>
                {showPicker && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden mt-2"
                  >
                    <DateWheelPicker value={date} onChange={setDate} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <textarea
                value={form.idea}
                onChange={(e) => { setForm((f) => ({ ...f, idea: e.target.value })); setErrors((er) => ({ ...er, idea: undefined })); }}
                placeholder={t.contact.ideaPlaceholder}
                rows={3}
                className={`${inputBase} resize-none ${errors.idea ? 'border-red-400' : 'border-[#FFB8E0]'}`}
              />
              {errors.idea && <p className="text-red-500 text-xs mt-1 ml-1">{errors.idea}</p>}
            </div>

            <GlassButton
              type="submit"
              size="default"
              glassColor="rgba(190, 89, 133, 0.28)"
              style={{ '--btn-text-color': 'white' } as React.CSSProperties}
              className="w-full"
            >
              <PaperPlaneTilt size={17} weight="fill" />
              {t.contact.submit}
            </GlassButton>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
