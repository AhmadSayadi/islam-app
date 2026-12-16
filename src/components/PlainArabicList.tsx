import React from 'react';
import type { PrayerItem } from '../data/prayers';
import type { ArabicSize } from './SettingsView';

interface PlainArabicListProps {
  items: PrayerItem[];
  showMeaning: boolean;
  arabicSize: ArabicSize;
}

const PLAIN_ARABIC_SIZE: Record<ArabicSize, string> = {
  sm: 'text-2xl sm:text-[1.8rem] leading-[2.3]',
  md: 'text-[1.8rem] sm:text-[2.2rem] leading-[2.35]',
  lg: 'text-[2.15rem] sm:text-[2.6rem] leading-[2.4]',
  xl: 'text-[2.45rem] sm:text-[3rem] leading-[2.45]',
};

export const PlainArabicList: React.FC<PlainArabicListProps> = ({
  items,
  showMeaning,
  arabicSize,
}) => {
  return (
    <div className="py-2 sm:py-4 divide-y divide-[#DCECE4] dark:divide-[#242B27]">
      {items.map((item) => (
        <section key={item.id} id={item.id} className="py-7 first:pt-2 last:pb-4">
          {/* Arabic text without card wrapper or line numbers */}
          <div dir="rtl" lang="ar" className="text-right space-y-3">
            {item.leadInArabic && (
              <p
                className={`font-arabic text-[#2C3A34] dark:text-[#D1DBD6] ${PLAIN_ARABIC_SIZE[arabicSize]}`}
              >
                {item.leadInArabic}
              </p>
            )}

            <p
              className={`font-arabic text-[#121D19] dark:text-[#F5F7F6] ${PLAIN_ARABIC_SIZE[arabicSize]}`}
            >
              {item.arabic}
              {item.arabicNote && (
                <span className="mr-3 text-[0.72em] text-[#0D946E] dark:text-[#34D399] font-normal">
                  ({item.arabicNote})
                </span>
              )}
            </p>
          </div>

          {/* Optional Meaning only (no Latin in Full Arab mode) */}
          {showMeaning && (
            <div className="mt-4 text-left">
              <p className="text-sm sm:text-[15px] text-[#33413B] dark:text-[#D1D5DB] leading-relaxed max-w-prose">
                <span className="font-semibold text-[#1E2925] dark:text-[#F2EFE9]">
                  Artinya:{' '}
                </span>
                {item.leadInTranslation
                  ? `${item.leadInTranslation} ${item.translation}`
                  : item.translation}
              </p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
};
