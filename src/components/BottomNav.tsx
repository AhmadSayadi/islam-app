import React from 'react';
import { BookOpenCheck, HandHeart, Home, ScrollText, Settings } from 'lucide-react';

export type ActiveTab = 'home' | 'sholat' | 'qunut' | 'tahlil' | 'settings';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab }) => {
  const tabs: { id: ActiveTab; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'sholat', label: 'Wirid & Doa', icon: BookOpenCheck },
    { id: 'qunut', label: 'Qunut', icon: HandHeart },
    { id: 'tahlil', label: 'Tahlil', icon: ScrollText },
    { id: 'settings', label: 'Setting', icon: Settings },
  ];

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#151816]/95 backdrop-blur-md border-t border-[#E6EFEA] dark:border-[#242B27] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-3xl mx-auto grid grid-cols-5 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0FA97F] ${
                isActive
                  ? 'text-[#0FA97F] dark:text-[#34D399]'
                  : 'text-[#8B9B94] dark:text-[#78827D] hover:text-[#475550] dark:hover:text-[#D1D5DB]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 w-7 h-0.5 rounded-full bg-[#0FA97F] dark:bg-[#34D399]"
                />
              )}
              <Icon
                className="w-5 h-5"
                strokeWidth={isActive ? 2.3 : 1.8}
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[11px] font-semibold leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
