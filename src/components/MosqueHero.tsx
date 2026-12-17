import React, { useMemo } from 'react';
import { Calendar, Moon, Sun } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface MosqueHeroProps {
  sholatCompleted: number;
  sholatTotal: number;
  tahlilCompleted: number;
  tahlilTotal: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSholat: () => void;
  onOpenTahlil: () => void;
}

function getCurrentPrayerSlot(): { name: string; label: string } {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 6) return { name: 'SUBUH', label: 'Waktu Subuh' };
  if (hour >= 6 && hour < 12) return { name: 'DHUHA', label: 'Waktu Dhuha' };
  if (hour >= 12 && hour < 15) return { name: 'DZUHUR', label: 'Waktu Dzuhur' };
  if (hour >= 15 && hour < 18) return { name: 'ASHAR', label: 'Waktu Ashar' };
  if (hour >= 18 && hour < 19) return { name: 'MAGHRIB', label: 'Waktu Maghrib' };
  return { name: 'ISYA', label: 'Waktu Isya' };
}

function getHijriDate(): string {
  const now = new Date();
  try {
    return new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(now);
  } catch {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(now);
  }
}

export const MosqueHero: React.FC<MosqueHeroProps> = ({
  sholatCompleted,
  sholatTotal,
  tahlilCompleted,
  tahlilTotal,
  darkMode,
  onToggleDarkMode,
  onOpenSholat,
  onOpenTahlil,
}) => {
  const prayerSlot = useMemo(() => getCurrentPrayerSlot(), []);
  const hijriDate = useMemo(() => getHijriDate(), []);

  return (
    <section
      aria-label="Ringkasan waktu dan progres bacaan"
      className="relative overflow-hidden bg-gradient-to-b from-[#0FA97F] via-[#12B886] to-[#0D946E] dark:from-[#0B4F3C] dark:via-[#0D5E47] dark:to-[#093D2F] text-white pb-16 sm:pb-22 pt-4 sm:pt-7 px-4 sm:px-8 rounded-b-[2rem] sm:rounded-3xl"
    >
      {/* Subtle geometric Islamic lattice pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.1]"
      >
        <defs>
          <pattern
            id="islamic-star-pattern"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z"
              fill="none"
              stroke="white"
              strokeWidth="1.2"
            />
            <circle cx="32" cy="32" r="14" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-star-pattern)" />
      </svg>

      {/* Top row: Hijri date & Theme */}
      <div className="relative z-10 max-w-4xl mx-auto flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/95 min-w-0">
          <Calendar className="w-3.5 h-3.5 shrink-0 opacity-90" aria-hidden="true" />
          <span className="truncate">{hijriDate}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <PWAInstallButton variant="compact" />

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode malam'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full bg-white/18 hover:bg-white/25 backdrop-blur-xs text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Siang</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Malam</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Center focal title */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mt-4 sm:mt-6">
        <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-white">
          {prayerSlot.name}
        </h1>
        <p className="mt-0.5 text-xs sm:text-sm text-white/85">{prayerSlot.label}</p>

        {/* Two minimalist frosted summary cards */}
        <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-3 sm:gap-5 max-w-sm mx-auto">
          <button
            type="button"
            onClick={onOpenSholat}
            className="rounded-2xl bg-white/16 hover:bg-white/24 active:scale-[0.98] backdrop-blur-xs px-3 py-2.5 sm:py-3 text-center transition-all cursor-pointer"
          >
            <span className="block text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-white/85">
              Wirid &amp; Doa
            </span>
            <span className="mt-0.5 block text-lg sm:text-2xl font-bold tabular-nums text-white">
              {sholatCompleted}
              <span className="text-xs sm:text-sm font-medium text-white/85"> / {sholatTotal}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTahlil}
            className="rounded-2xl bg-white/16 hover:bg-white/24 active:scale-[0.98] backdrop-blur-xs px-3 py-2.5 sm:py-3 text-center transition-all cursor-pointer"
          >
            <span className="block text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-white/85">
              Tahlil
            </span>
            <span className="mt-0.5 block text-lg sm:text-2xl font-bold tabular-nums text-white">
              {tahlilCompleted}
              <span className="text-xs sm:text-sm font-medium text-white/85"> / {tahlilTotal}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Mosque Dome & Minaret Silhouette along bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 130"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-14 sm:h-24 text-[#0A7D5C] dark:text-[#062C22]"
      >
        <path
          fill="currentColor"
          d="M0,130 L0,104 L58,104 L58,64 L66,44 L74,64 L74,104 L125,104 L125,86 Q155,58 185,86 L185,104 L245,104 L245,42 L253,18 L261,42 L261,104 L330,104 Q370,68 410,104 L460,104 L460,72 Q515,32 570,72 L570,104 L596,104 L596,38 L600,14 L604,38 L604,104 L630,104 Q685,32 740,104 L790,104 Q830,68 870,104 L939,104 L939,42 L947,18 L955,42 L955,104 L1015,104 Q1045,58 1075,86 L1075,104 L1126,104 L1126,64 L1134,44 L1142,64 L1142,104 L1200,104 L1200,130 Z"
        />
        <circle cx="600" cy="14" r="7" fill="currentColor" />
      </svg>
    </section>
  );
};
