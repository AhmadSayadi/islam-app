import React from 'react';
import {
  AlignRight,
  BookOpen,
  Eye,
  LayoutList,
  Moon,
  RotateCcw,
  Sun,
  Type,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

export type ArabicSize = 'sm' | 'md' | 'lg' | 'xl';
export type ReaderLayout = 'card' | 'plain';

interface SettingsViewProps {
  showMeaning: boolean;
  onToggleMeaning: () => void;
  showLatin: boolean;
  onToggleLatin: () => void;
  arabicSize: ArabicSize;
  onChangeArabicSize: (size: ArabicSize) => void;
  readerLayout: ReaderLayout;
  onChangeReaderLayout: (layout: ReaderLayout) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  totalCompleted: number;
  totalItems: number;
  onResetAll: () => void;
}

const SIZE_OPTIONS: { id: ArabicSize; label: string }[] = [
  { id: 'sm', label: 'Kecil' },
  { id: 'md', label: 'Sedang' },
  { id: 'lg', label: 'Besar' },
  { id: 'xl', label: 'Ekstra' },
];

const PREVIEW_SIZE: Record<ArabicSize, string> = {
  sm: 'text-2xl leading-[2.2]',
  md: 'text-[1.75rem] leading-[2.25]',
  lg: 'text-[2.1rem] leading-[2.3]',
  xl: 'text-[2.45rem] leading-[2.35]',
};

export const SettingsView: React.FC<SettingsViewProps> = ({
  showMeaning,
  onToggleMeaning,
  showLatin,
  onToggleLatin,
  arabicSize,
  onChangeArabicSize,
  readerLayout,
  onChangeReaderLayout,
  darkMode,
  onToggleDarkMode,
  totalCompleted,
  totalItems,
  onResetAll,
}) => {
  return (
    <div className="space-y-4">
      {/* Live Preview Card */}
      <section
        aria-label="Pratinjau tampilan bacaan"
        className="rounded-3xl bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] p-5 sm:p-6"
      >
        <p className="text-xs font-semibold text-[#0D946E] dark:text-[#34D399] mb-3">
          Pratinjau Teks
        </p>
        <p
          dir="rtl"
          lang="ar"
          className={`font-arabic text-right text-[#16201C] dark:text-[#F5F7F6] ${PREVIEW_SIZE[arabicSize]}`}
        >
          بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ
        </p>
        {readerLayout === 'card' && showLatin && (
          <p className="mt-3 text-sm text-[#0F766E] dark:text-[#6EE7B7]">
            Bismillaahir rohmaanir rohiim.
          </p>
        )}
        {showMeaning && (
          <p className="mt-2 text-sm text-[#33413B] dark:text-[#D1D5DB]">
            Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.
          </p>
        )}
      </section>

      {/* Gaya Tampilan */}
      <section className="rounded-3xl bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] p-4 sm:p-6 space-y-4">
        <h2 className="text-sm font-bold text-[#1E2925] dark:text-[#F2EFE9]">
          Gaya &amp; Tampilan Bacaan
        </h2>

        {/* Mode Card vs Full Arab */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#5B6B64] dark:text-[#9CA3AF]">
            Tampilan Halaman Bacaan
          </p>
          <div className="grid grid-cols-2 gap-2 bg-[#F3FAF7] dark:bg-[#111513] border border-[#D7EDE2] dark:border-[#26302B] rounded-2xl p-1">
            <button
              type="button"
              onClick={() => onChangeReaderLayout('card')}
              className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                readerLayout === 'card'
                  ? 'bg-[#0FA97F] text-white'
                  : 'text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9]'
              }`}
            >
              <LayoutList className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Dengan Card</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeReaderLayout('plain')}
              className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                readerLayout === 'plain'
                  ? 'bg-[#0FA97F] text-white'
                  : 'text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9]'
              }`}
            >
              <AlignRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Full Arab</span>
            </button>
          </div>
          <p className="text-[11px] text-[#64746E] dark:text-[#9CA3AF]">
            Mode Full Arab menampilkan bacaan Arab secara menyambung tanpa card dan tanpa tulisan Latin.
          </p>
        </div>

        <div className="border-t border-[#ECF5F0] dark:border-[#222925] pt-4 space-y-3">
          {/* Toggle Arti */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-2xl bg-[#E6FBF3] dark:bg-[#122D23] text-[#0D946E] dark:text-[#34D399] flex items-center justify-center shrink-0">
                <Eye className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E2925] dark:text-[#F2EFE9]">
                  Tampilkan Arti
                </p>
                <p className="text-xs text-[#5B6B64] dark:text-[#9CA3AF]">
                  Terjemahan bahasa Indonesia di bawah bacaan Arab
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showMeaning}
              onClick={onToggleMeaning}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA97F] ${
                showMeaning ? 'bg-[#0FA97F]' : 'bg-[#D1DDD7] dark:bg-[#2E3833]'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                  showMeaning ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Toggle Latin */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-2xl bg-[#E6FBF3] dark:bg-[#122D23] text-[#0D946E] dark:text-[#34D399] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E2925] dark:text-[#F2EFE9]">
                  Tampilkan Tulisan Latin
                </p>
                <p className="text-xs text-[#5B6B64] dark:text-[#9CA3AF]">
                  {readerLayout === 'plain'
                    ? 'Hanya aktif pada tampilan Dengan Card'
                    : 'Transliterasi huruf Latin untuk membantu bacaan'}
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showLatin}
              disabled={readerLayout === 'plain'}
              onClick={onToggleLatin}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA97F] disabled:opacity-40 disabled:cursor-not-allowed ${
                showLatin && readerLayout !== 'plain'
                  ? 'bg-[#0FA97F]'
                  : 'bg-[#D1DDD7] dark:bg-[#2E3833]'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                  showLatin && readerLayout !== 'plain' ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Ukuran Huruf & Tema */}
      <section className="rounded-3xl bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] p-4 sm:p-6 space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 text-[#0D946E] dark:text-[#34D399]" aria-hidden="true" />
            <h2 className="text-sm font-bold text-[#1E2925] dark:text-[#F2EFE9]">
              Ukuran Huruf Arab
            </h2>
          </div>
          <div className="grid grid-cols-4 gap-1.5 bg-[#F3FAF7] dark:bg-[#111513] border border-[#D7EDE2] dark:border-[#26302B] rounded-2xl p-1">
            {SIZE_OPTIONS.map((opt) => {
              const active = arabicSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeArabicSize(opt.id)}
                  className={`py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0FA97F] text-white'
                      : 'text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#ECF5F0] dark:border-[#222925] pt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-2xl bg-[#E6FBF3] dark:bg-[#122D23] text-[#0D946E] dark:text-[#34D399] flex items-center justify-center shrink-0">
              {darkMode ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#1E2925] dark:text-[#F2EFE9]">
                Mode Malam
              </p>
              <p className="text-xs text-[#5B6B64] dark:text-[#9CA3AF]">
                Tampilan gelap yang nyaman di mata saat malam
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={darkMode}
            onClick={onToggleDarkMode}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FA97F] ${
              darkMode ? 'bg-[#0FA97F]' : 'bg-[#D1DDD7] dark:bg-[#2E3833]'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                darkMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Reset Hitungan */}
      <section className="rounded-3xl bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-[#1E2925] dark:text-[#F2EFE9]">
            Hitungan Pengulangan
          </h2>
          <p className="text-xs text-[#5B6B64] dark:text-[#9CA3AF] tabular-nums mt-0.5">
            {totalCompleted} dari {totalItems} bacaan sudah ditandai selesai
          </p>
        </div>
        <button
          type="button"
          onClick={onResetAll}
          disabled={totalCompleted === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#F3FAF7] dark:bg-[#111513] border border-[#D7EDE2] dark:border-[#26302B] text-xs font-semibold text-[#0D946E] dark:text-[#34D399] hover:border-[#0FA97F] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset Semua Hitungan</span>
        </button>
      </section>

      <PWAInstallButton variant="card" />
    </div>
  );
};
