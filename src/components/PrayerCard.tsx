import React, { useState } from 'react';
import { Check, Copy, Minus, Plus, RotateCcw } from 'lucide-react';
import type { PrayerItem } from '../data/prayers';
import type { ArabicSize } from './SettingsView';

interface PrayerCardProps {
  item: PrayerItem;
  count: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onResetItem: (id: string) => void;
  showMeaning: boolean;
  showLatin: boolean;
  arabicSize: ArabicSize;
}

const ARABIC_TEXT_SIZE: Record<ArabicSize, string> = {
  sm: 'text-2xl sm:text-[1.75rem] leading-[2.25]',
  md: 'text-[1.75rem] sm:text-[2.1rem] leading-[2.3]',
  lg: 'text-[2.05rem] sm:text-[2.5rem] leading-[2.35]',
  xl: 'text-[2.35rem] sm:text-[2.9rem] leading-[2.4]',
};

export const PrayerCard: React.FC<PrayerCardProps> = ({
  item,
  count,
  onIncrement,
  onDecrement,
  onResetItem,
  showMeaning,
  showLatin,
  arabicSize,
}) => {
  const [copied, setCopied] = useState(false);
  const isCompleted = count >= item.targetCount;
  const isMultiRepeat = item.targetCount > 1;
  const progressPct = Math.min(100, Math.round((count / item.targetCount) * 100));

  const handleCopy = async () => {
    const parts = [
      item.leadInArabic ? `${item.leadInArabic}\n${item.arabic}` : item.arabic,
    ];
    if (showLatin) {
      parts.push(item.leadInLatin ? `${item.leadInLatin}\n${item.latin}` : item.latin);
    }
    if (showMeaning) {
      parts.push(
        item.leadInTranslation
          ? `Artinya: ${item.leadInTranslation} ${item.translation}`
          : `Artinya: ${item.translation}`,
      );
    }
    try {
      await navigator.clipboard.writeText(parts.join('\n\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts; ignore safely.
    }
  };

  return (
    <article
      id={item.id}
      className={`rounded-3xl border transition-colors p-4 sm:p-7 ${
        isCompleted
          ? 'bg-[#ECFDF5] dark:bg-[#11241C] border-[#A7F3D0] dark:border-[#1E4D38]'
          : 'bg-white dark:bg-[#171A18] border-[#E6F3ED] dark:border-[#242B27]'
      }`}
    >
      {/* Top unboxed metadata row */}
      <div className="flex items-start justify-between gap-2 pb-3.5 border-b border-[#ECF5F0] dark:border-[#222925]">
        <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#E6FBF3] dark:bg-[#122D23] text-[#0D946E] dark:text-[#34D399] font-mono text-xs sm:text-sm font-bold tabular-nums flex items-center justify-center shrink-0">
            {String(item.number).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-[#5B6B64] dark:text-[#9CA3AF] tabular-nums">
              <span>
                {item.section === 'wirid'
                  ? 'Wirid'
                  : item.section === 'doa'
                    ? 'Doa'
                    : item.section === 'qunut'
                      ? 'Qunut'
                      : 'Tahlil'}
              </span>
              {item.sourceLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.sourceLabel}</span>
                </>
              )}
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0D946E] dark:text-[#34D399]">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Selesai
                  </span>
                </>
              )}
            </div>
            <h3 className="mt-0.5 text-[15px] sm:text-lg font-bold text-[#1E2925] dark:text-[#F2EFE9] leading-snug">
              {item.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Salin bacaan"
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-xl text-xs font-semibold text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#0D946E] dark:hover:text-[#34D399] hover:bg-[#E6FBF3] dark:hover:bg-[#122D23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0D946E] dark:text-[#34D399]" aria-hidden="true" />
              <span className="hidden sm:inline">Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Salin</span>
            </>
          )}
        </button>
      </div>

      {/* Lead-in Arabic phrase when present */}
      {item.leadInArabic && (
        <div className="mt-5 pb-4 border-b border-dashed border-[#D7EDE2] dark:border-[#242B27]">
          <p className="text-xs font-semibold text-[#0D946E] dark:text-[#34D399] mb-2">
            Bacaan Pembuka Tasbih
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-right text-xl sm:text-2xl leading-[2.2] text-[#1E2925] dark:text-[#E7E5E4]"
          >
            {item.leadInArabic}
          </p>
          {showLatin && item.leadInLatin && (
            <p className="mt-2 text-sm text-[#0F766E] dark:text-[#6EE7B7] italic leading-relaxed">
              {item.leadInLatin}
            </p>
          )}
          {showMeaning && item.leadInTranslation && (
            <p className="mt-1.5 text-sm text-[#3F4D47] dark:text-[#D1D5DB] leading-relaxed">
              {item.leadInTranslation}
            </p>
          )}
        </div>
      )}

      {/* Primary Arabic Text */}
      <div className="mt-5">
        <div dir="rtl" lang="ar" className="text-right">
          <p
            className={`font-arabic text-[#16201C] dark:text-[#F5F7F6] ${ARABIC_TEXT_SIZE[arabicSize]}`}
          >
            {item.arabic}
            {item.arabicNote && (
              <span className="mr-3 inline-block text-[0.72em] text-[#0D946E] dark:text-[#34D399] font-normal">
                ({item.arabicNote})
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Optional Latin */}
      {showLatin && (
        <div className="mt-5 pt-4 border-t border-[#ECF5F0] dark:border-[#222925]">
          <p className="text-xs font-semibold text-[#5B6B64] dark:text-[#9CA3AF] mb-1">
            Tulisan Latin
          </p>
          <p className="text-sm sm:text-[15px] text-[#0F766E] dark:text-[#6EE7B7] leading-relaxed">
            {item.latin}
          </p>
        </div>
      )}

      {/* Optional Meaning (Artinya) */}
      {showMeaning && (
        <div className="mt-4 pt-4 border-t border-[#ECF5F0] dark:border-[#222925]">
          <p className="text-xs font-semibold text-[#5B6B64] dark:text-[#9CA3AF] mb-1">
            Artinya
          </p>
          <p className="text-sm sm:text-[15px] text-[#33413B] dark:text-[#D1D5DB] leading-relaxed max-w-prose">
            {item.translation}
          </p>
        </div>
      )}

      {/* Repetition / Tasbih Action Bar */}
      <div className="mt-5 pt-4 border-t border-[#ECF5F0] dark:border-[#222925] flex flex-wrap items-center justify-between gap-3">
        {isMultiRepeat ? (
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onIncrement(item.id)}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-5 py-2.5 min-h-[46px] rounded-2xl text-sm font-semibold transition-transform active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA97F] ${
                isCompleted
                  ? 'bg-[#0D946E] text-white hover:bg-[#0B7D5D]'
                  : 'bg-[#0FA97F] text-white hover:bg-[#0D946E]'
              }`}
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Hitung</span>
              <span className="tabular-nums font-mono text-xs bg-white/20 px-2 py-0.5 rounded-lg">
                {count}/{item.targetCount}
              </span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onDecrement(item.id)}
                disabled={count === 0}
                aria-label="Kurangi hitungan satu"
                className="min-h-[46px] min-w-[46px] inline-flex items-center justify-center rounded-2xl bg-[#F3FAF7] dark:bg-[#111513] border border-[#D7EDE2] dark:border-[#26302B] text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onResetItem(item.id)}
                disabled={count === 0}
                aria-label="Ulangi hitungan dari nol"
                className="min-h-[46px] min-w-[46px] inline-flex items-center justify-center rounded-2xl bg-[#F3FAF7] dark:bg-[#111513] border border-[#D7EDE2] dark:border-[#26302B] text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => (isCompleted ? onResetItem(item.id) : onIncrement(item.id))}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl text-sm font-semibold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA97F] ${
              isCompleted
                ? 'bg-[#0FA97F] text-white border-[#0FA97F]'
                : 'bg-[#F3FAF7] dark:bg-[#111513] text-[#1E2925] dark:text-[#E7E5E4] border-[#D7EDE2] dark:border-[#26302B] hover:border-[#0FA97F]'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isCompleted ? 'Sudah Dibaca' : 'Tandai Dibaca'}</span>
          </button>
        )}

        {isMultiRepeat && (
          <div className="flex items-center gap-2.5 ml-auto">
            <div className="w-24 h-2 rounded-full bg-[#E6F3ED] dark:bg-[#222925] overflow-hidden">
              <div
                className="h-full bg-[#0FA97F] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-[#5B6B64] dark:text-[#9CA3AF]">
              {progressPct}%
            </span>
          </div>
        )}
      </div>
    </article>
  );
};
