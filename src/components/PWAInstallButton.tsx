import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleAction = () => {
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      {variant === 'card' ? (
        <section className="rounded-3xl bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-2xl bg-[#E6FBF3] dark:bg-[#122D23] text-[#0D946E] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#1E2925] dark:text-[#F2EFE9]">
                Install Aplikasi (Offline)
              </h2>
              <p className="text-xs text-[#5B6B64] dark:text-[#9CA3AF]">
                Pasang di layar utama HP agar bisa dibuka tanpa internet
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAction}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#0FA97F] hover:bg-[#0D946E] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{isIOS ? 'Panduan iOS' : 'Pasang Aplikasi'}</span>
          </button>
        </section>
      ) : (
        <button
          type="button"
          onClick={handleAction}
          aria-label="Pasang aplikasi Wirid & Doa"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full bg-white/18 hover:bg-white/25 backdrop-blur-xs text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Install</span>
        </button>
      )}

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <h3
                id="ios-install-title"
                className="text-base font-bold text-[#1E2925] dark:text-[#F2EFE9]"
              >
                Pasang di iPhone / iPad
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Tutup panduan"
                className="p-1.5 rounded-xl text-[#5B6B64] hover:bg-[#F3FAF7] dark:hover:bg-[#111513] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="mt-3 space-y-2 text-sm text-[#33413B] dark:text-[#D1D5DB] list-decimal list-inside">
              <li>
                Ketuk tombol <strong>Bagikan (Share)</strong> pada bilah Safari.
              </li>
              <li>
                Gulir ke bawah lalu pilih <strong>Tambah ke Layar Utama</strong> (Add to Home Screen).
              </li>
              <li>
                Ketuk <strong>Tambah</strong> untuk membuka aplikasi secara offline.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 min-h-[42px] rounded-xl bg-[#0FA97F] hover:bg-[#0D946E] text-white text-sm font-semibold cursor-pointer"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};
