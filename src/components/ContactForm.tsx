'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperPlaneTilt, CheckCircle } from '@phosphor-icons/react';
import { useLanguage } from '@/contexts/LanguageContext';

interface FormState {
  name: string;
  contact: string;
  idea: string;
  date: string;
}

export default function ContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    idea: '',
    date: '',
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Gerekli';
    if (!form.idea.trim()) newErrors.idea = 'Gerekli';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const message = [
      `Merhaba Deniz! 🌸`,
      ``,
      `Ad: ${form.name}`,
      form.contact ? `İletişim: ${form.contact}` : '',
      ``,
      `Dövme fikrim:`,
      form.idea,
      form.date ? `\nTercih ettiğim tarih/konum: ${form.date}` : '',
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/905533659319?text=${encoded}`;

    setSent(true);
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 600);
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
            <h3 className="font-script text-3xl text-[#BE5985]">
              {t.contact.successTitle}
            </h3>
            <p className="text-[#6B5A64] text-sm">{t.contact.successText}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-4"
            noValidate
          >
            <div>
              <input
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((f) => ({ ...f, name: e.target.value }));
                  setErrors((er) => ({ ...er, name: undefined }));
                }}
                placeholder={t.contact.namePlaceholder}
                className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-[#FFB8E0]'}`}
                aria-label={t.contact.namePlaceholder}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                value={form.contact}
                onChange={(e) =>
                  setForm((f) => ({ ...f, contact: e.target.value }))
                }
                placeholder={t.contact.emailPlaceholder}
                className={`${inputBase} border-[#FFB8E0]`}
                aria-label={t.contact.emailPlaceholder}
              />
            </div>

            <div>
              <textarea
                value={form.idea}
                onChange={(e) => {
                  setForm((f) => ({ ...f, idea: e.target.value }));
                  setErrors((er) => ({ ...er, idea: undefined }));
                }}
                placeholder={t.contact.ideaPlaceholder}
                rows={4}
                className={`${inputBase} resize-none ${errors.idea ? 'border-red-400' : 'border-[#FFB8E0]'}`}
                aria-label={t.contact.ideaPlaceholder}
                aria-invalid={!!errors.idea}
              />
              {errors.idea && (
                <p className="text-red-500 text-xs mt-1 ml-1">{errors.idea}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                value={form.date}
                onChange={(e) =>
                  setForm((f) => ({ ...f, date: e.target.value }))
                }
                placeholder={t.contact.datePlaceholder}
                className={`${inputBase} border-[#FFB8E0]`}
                aria-label={t.contact.datePlaceholder}
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#BE5985] text-white font-medium py-4 rounded-full hover:bg-[#EC7FA9] transition-colors active:scale-[0.98] text-sm"
            >
              <PaperPlaneTilt size={17} weight="fill" />
              {t.contact.submit}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
