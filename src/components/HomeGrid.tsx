import React from 'react';
import {
  BookOpenCheck,
  HandHeart,
  ScrollText,
  Settings,
} from 'lucide-react';

interface HomeGridProps {
  onOpenSholat: () => void;
  onOpenQunut: () => void;
  onOpenTahlil: () => void;
  onOpenSettings: () => void;
}

export const HomeGrid: React.FC<HomeGridProps> = ({
  onOpenSholat,
  onOpenQunut,
  onOpenTahlil,
  onOpenSettings,
}) => {
  const tiles = [
    {
      id: 'sholat',
      label: 'Wirid & Doa',
      icon: BookOpenCheck,
      onClick: onOpenSholat,
    },
    {
      id: 'qunut',
      label: 'Doa Qunut',
      icon: HandHeart,
      onClick: onOpenQunut,
    },
    {
      id: 'tahlil',
      label: 'Tahlil',
      icon: ScrollText,
      onClick: onOpenTahlil,
    },
    {
      id: 'settings',
      label: 'Setting',
      icon: Settings,
      onClick: onOpenSettings,
    },
  ];

  return (
    <section
      aria-label="Menu utama aplikasi"
      className="relative z-20 -mt-10 sm:-mt-12 mx-4 sm:mx-auto max-w-xl bg-white dark:bg-[#171A18] rounded-3xl shadow-[0_12px_32px_-12px_rgba(10,125,92,0.16)] dark:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.6)] border border-[#E6F3ED] dark:border-[#242B27] px-3 py-5 sm:p-7"
    >
      <div className="grid grid-cols-4 gap-x-2 sm:gap-x-6">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={tile.onClick}
              className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA97F] rounded-2xl py-1 cursor-pointer min-w-0"
            >
              <span className="w-13 h-13 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-transform duration-150 group-active:scale-95 bg-[#E6FBF3] dark:bg-[#122D23] text-[#0D946E] dark:text-[#34D399] group-hover:bg-[#D5F7EA] dark:group-hover:bg-[#173A2D]">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <span className="mt-2 text-[11px] sm:text-sm font-medium text-[#1E2925] dark:text-[#F2EFE9] leading-tight truncate max-w-full">
                {tile.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
