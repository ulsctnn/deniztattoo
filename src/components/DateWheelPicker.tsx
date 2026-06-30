'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const ITEM_H = 44;
const VISIBLE = 5;
const BG = '#FFEDFA';

function daysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

function currentYear() {
  return new Date().getFullYear();
}

interface WheelColProps {
  items: string[];
  selectedIndex: number;
  onSelect: (i: number) => void;
  flex?: string;
}

function WheelCol({ items, selectedIndex, onSelect, flex = 'flex-1' }: WheelColProps) {
  const ref = useRef<HTMLDivElement>(null);
  const tid = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const userScrolling = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTop = selectedIndex * ITEM_H;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || userScrolling.current) return;
    el.scrollTo({ top: selectedIndex * ITEM_H, behavior: 'smooth' });
  }, [selectedIndex]);

  const onScroll = useCallback(() => {
    userScrolling.current = true;
    clearTimeout(tid.current);
    tid.current = setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const idx = Math.round(el.scrollTop / ITEM_H);
      const clamped = Math.max(0, Math.min(items.length - 1, idx));
      onSelect(clamped);
      el.scrollTo({ top: clamped * ITEM_H, behavior: 'smooth' });
      setTimeout(() => { userScrolling.current = false; }, 200);
    }, 120);
  }, [items.length, onSelect]);

  return (
    <div className={`relative overflow-hidden ${flex}`} style={{ height: ITEM_H * VISIBLE }}>
      {/* fade edges */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: `linear-gradient(to bottom, ${BG} 0%, transparent 30%, transparent 70%, ${BG} 100%)`,
        }}
      />
      {/* selection bar */}
      <div
        className="absolute inset-x-1 pointer-events-none z-10 rounded-xl"
        style={{
          top: ITEM_H * 2,
          height: ITEM_H,
          background: 'rgba(236,127,169,0.13)',
          border: '1px solid rgba(190,89,133,0.3)',
        }}
      />
      <div
        ref={ref}
        onScroll={onScroll}
        className="h-full overflow-y-scroll [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: 'y mandatory', scrollbarWidth: 'none' }}
      >
        <div style={{ height: ITEM_H * 2 }} />
        {items.map((item, i) => (
          <div
            key={i}
            style={{ height: ITEM_H, scrollSnapAlign: 'center' }}
            className="flex items-center justify-center cursor-pointer select-none"
            onClick={() => {
              onSelect(i);
              ref.current?.scrollTo({ top: i * ITEM_H, behavior: 'smooth' });
            }}
          >
            <span
              className="text-sm transition-all duration-100"
              style={{
                fontWeight: i === selectedIndex ? 600 : 400,
                color: i === selectedIndex ? '#2B2B2B' : '#6B5A64',
              }}
            >
              {item}
            </span>
          </div>
        ))}
        <div style={{ height: ITEM_H * 2 }} />
      </div>
    </div>
  );
}

export interface WheelDate {
  day: number;
  month: number;
  year: number;
}

interface DateWheelPickerProps {
  value: WheelDate;
  onChange: (d: WheelDate) => void;
}

export default function DateWheelPicker({ value, onChange }: DateWheelPickerProps) {
  const { locale } = useLanguage();
  const base = currentYear();
  const years = Array.from({ length: 3 }, (_, i) => String(base + i));
  const months = Array.from({ length: 12 }, (_, i) =>
    new Date(2024, i, 1).toLocaleDateString(locale, { month: 'long' })
  );
  const days = Array.from(
    { length: daysInMonth(value.month, value.year) },
    (_, i) => String(i + 1).padStart(2, '0'),
  );

  const dayIdx = Math.min(value.day - 1, days.length - 1);
  const monthIdx = value.month - 1;
  const yearIdx = years.indexOf(String(value.year));

  return (
    <div
      className="flex rounded-2xl overflow-hidden border border-[#FFB8E0] bg-[#FFEDFA]"
      style={{ height: ITEM_H * VISIBLE }}
    >
      {/* dividers */}
      <WheelCol
        items={days}
        selectedIndex={dayIdx}
        onSelect={(i) => onChange({ ...value, day: i + 1 })}
        flex="w-[25%]"
      />
      <div className="w-px bg-[#FFB8E0]/40 self-stretch" />
      <WheelCol
        items={months}
        selectedIndex={monthIdx}
        onSelect={(i) => {
          const maxDay = daysInMonth(i + 1, value.year);
          onChange({ ...value, month: i + 1, day: Math.min(value.day, maxDay) });
        }}
        flex="flex-1"
      />
      <div className="w-px bg-[#FFB8E0]/40 self-stretch" />
      <WheelCol
        items={years}
        selectedIndex={Math.max(0, yearIdx)}
        onSelect={(i) => {
          const y = base + i;
          const maxDay = daysInMonth(value.month, y);
          onChange({ ...value, year: y, day: Math.min(value.day, maxDay) });
        }}
        flex="w-[30%]"
      />
    </div>
  );
}
