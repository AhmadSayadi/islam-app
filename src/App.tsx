import React, { useEffect, useMemo, useState } from 'react';
import { BottomNav, type ActiveTab } from './components/BottomNav';
import { HomeGrid } from './components/HomeGrid';
import { MosqueHero } from './components/MosqueHero';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PlainArabicList } from './components/PlainArabicList';
import { PrayerCard } from './components/PrayerCard';
import { SettingsView, type ArabicSize, type ReaderLayout } from './components/SettingsView';
import { ALL_PRAYERS, DOA_ITEMS, QUNUT_ITEMS, TAHLIL_ITEMS, WIRID_ITEMS } from './data/prayers';
import { TAHLIL_MADURA_ITEMS } from './data/tahlilMadura';

const STORAGE_KEY = 'wirid-doa-preferences-v1';

export type TahlilVersion = 'nu' | 'madura';

interface StoredState {
  showMeaning: boolean;
  showLatin: boolean;
  arabicSize: ArabicSize;
  readerLayout: ReaderLayout;
  tahlilVersion: TahlilVersion;
  darkMode: boolean;
  counts: Record<string, number>;
}

const DEFAULT_STATE: StoredState = {
  showMeaning: true,
  showLatin: true,
  arabicSize: 'md',
  readerLayout: 'card',
  tahlilVersion: 'nu',
  darkMode: false,
  counts: {},
};

function loadInitialState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      showMeaning: typeof parsed.showMeaning === 'boolean' ? parsed.showMeaning : true,
      showLatin: typeof parsed.showLatin === 'boolean' ? parsed.showLatin : true,
      arabicSize:
        parsed.arabicSize === 'sm' ||
        parsed.arabicSize === 'md' ||
        parsed.arabicSize === 'lg' ||
        parsed.arabicSize === 'xl'
          ? parsed.arabicSize
          : 'md',
      readerLayout: parsed.readerLayout === 'plain' ? 'plain' : 'card',
      tahlilVersion: parsed.tahlilVersion === 'madura' ? 'madura' : 'nu',
      darkMode: typeof parsed.darkMode === 'boolean' ? parsed.darkMode : false,
      counts: parsed.counts && typeof parsed.counts === 'object' ? parsed.counts : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [initial] = useState<StoredState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [showMeaning, setShowMeaning] = useState<boolean>(initial.showMeaning);
  const [showLatin, setShowLatin] = useState<boolean>(initial.showLatin);
  const [arabicSize, setArabicSize] = useState<ArabicSize>(initial.arabicSize);
  const [readerLayout, setReaderLayout] = useState<ReaderLayout>(initial.readerLayout);
  const [tahlilVersion, setTahlilVersion] = useState<TahlilVersion>(initial.tahlilVersion);
  const [darkMode, setDarkMode] = useState<boolean>(initial.darkMode);
  const [counts, setCounts] = useState<Record<string, number>>(initial.counts);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);

    const titles: Record<ActiveTab, string> = {
      home: 'Wirid & Doa Sholat – Dzikir, Qunut & Tahlil',
      sholat: 'Wirid & Doa Setelah Sholat Fardhu – Wirid & Doa Sholat',
      qunut: 'Doa Qunut Subuh & Witir – Wirid & Doa Sholat',
      tahlil:
        tahlilVersion === 'madura'
          ? 'Tahlil Madura & Doa Arwah – Wirid & Doa Sholat'
          : 'Tahlil NU Online & Doa Arwah – Wirid & Doa Sholat',
      settings: 'Pengaturan Tampilan – Wirid & Doa Sholat',
    };
    document.title = titles[activeTab];
  }, [activeTab, tahlilVersion]);

  useEffect(() => {
    try {
      const payload: StoredState = {
        showMeaning,
        showLatin,
        arabicSize,
        readerLayout,
        tahlilVersion,
        darkMode,
        counts,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors safely.
    }
  }, [showMeaning, showLatin, arabicSize, readerLayout, tahlilVersion, darkMode, counts]);

  useEffect(() => {
    if (!pendingScrollId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingScrollId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollId(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pendingScrollId, activeTab]);

  const sholatItems = useMemo(() => [...WIRID_ITEMS, ...DOA_ITEMS], []);
  const activeTahlilItems = useMemo(
    () => (tahlilVersion === 'madura' ? TAHLIL_MADURA_ITEMS : TAHLIL_ITEMS),
    [tahlilVersion],
  );
  const allSearchableItems = useMemo(
    () => [...ALL_PRAYERS, ...TAHLIL_MADURA_ITEMS],
    [],
  );

  const sholatCompleted = useMemo(
    () => sholatItems.filter((item) => (counts[item.id] ?? 0) >= item.targetCount).length,
    [counts, sholatItems],
  );
  const qunutCompleted = useMemo(
    () => QUNUT_ITEMS.filter((item) => (counts[item.id] ?? 0) >= item.targetCount).length,
    [counts],
  );
  const tahlilCompleted = useMemo(
    () => activeTahlilItems.filter((item) => (counts[item.id] ?? 0) >= item.targetCount).length,
    [counts, activeTahlilItems],
  );

  const handleIncrement = (id: string) => {
    const item = allSearchableItems.find((entry) => entry.id === id);
    if (!item) return;
    setCounts((prev) => {
      const current = prev[id] ?? 0;
      const next = Math.min(item.targetCount, current + 1);
      return { ...prev, [id]: next };
    });
  };

  const handleDecrement = (id: string) => {
    setCounts((prev) => {
      const current = prev[id] ?? 0;
      return { ...prev, [id]: Math.max(0, current - 1) };
    });
  };

  const handleResetItem = (id: string) => {
    setCounts((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleResetAll = () => {
    setCounts({});
  };

  const handleJumpToSholatItem = (id: string) => {
    setActiveTab('sholat');
    setPendingScrollId(id);
  };

  const handleChangeTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCompleted = sholatCompleted + qunutCompleted + tahlilCompleted;
  const totalItemsCount = sholatItems.length + QUNUT_ITEMS.length + activeTahlilItems.length;

  return (
    <div className="min-h-screen overflow-x-hidden flex flex-col bg-[#F4FAF7] text-[#1E2925] dark:bg-[#0F1311] dark:text-[#F2EFE9] pb-24 transition-colors">
      <OfflineIndicator />
      {activeTab === 'home' ? (
        <main className="w-full max-w-4xl mx-auto sm:pt-6 sm:px-6 pb-4">
          <MosqueHero
            sholatCompleted={sholatCompleted}
            sholatTotal={sholatItems.length}
            tahlilCompleted={tahlilCompleted}
            tahlilTotal={activeTahlilItems.length}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((v) => !v)}
            onOpenSholat={() => handleChangeTab('sholat')}
            onOpenTahlil={() => handleChangeTab('tahlil')}
          />

          <HomeGrid
            onOpenSholat={() => handleChangeTab('sholat')}
            onOpenQunut={() => handleChangeTab('qunut')}
            onOpenTahlil={() => handleChangeTab('tahlil')}
            onOpenSettings={() => handleChangeTab('settings')}
          />
        </main>
      ) : (
        <div className="w-full max-w-4xl mx-auto sm:pt-6 sm:px-6 space-y-4 sm:space-y-5">
          {/* Compact Emerald Header Banner */}
          <header className="relative overflow-hidden bg-gradient-to-r from-[#0FA97F] to-[#0D946E] dark:from-[#0B4F3C] dark:to-[#093D2F] text-white px-4 py-4 sm:px-7 sm:py-6 rounded-b-3xl sm:rounded-3xl flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-medium text-white/85">
                {activeTab === 'sholat'
                  ? '15 Wirid & 13 Doa Setelah Sholat Fardhu'
                  : activeTab === 'qunut'
                    ? 'Doa Qunut Subuh & Witir'
                    : activeTab === 'tahlil'
                      ? `${activeTahlilItems.length} Bacaan & Doa Tahlil (${
                          tahlilVersion === 'madura' ? 'Madura' : 'NU Online'
                        })`
                      : 'Tampilan, Huruf Arab & Terjemahan'}
              </p>
              <h1 className="mt-0.5 text-lg sm:text-2xl font-bold text-white truncate">
                {activeTab === 'sholat'
                  ? 'Wirid & Doa Setelah Sholat'
                  : activeTab === 'qunut'
                    ? 'Doa Qunut'
                    : activeTab === 'tahlil'
                      ? 'Bacaan Tahlil & Doa Arwah'
                      : 'Setting'}
              </h1>
            </div>

            {activeTab !== 'settings' && (
              <span className="px-3 py-1.5 rounded-xl bg-white/18 text-xs font-semibold tabular-nums shrink-0">
                {activeTab === 'sholat'
                  ? `${sholatCompleted}/${sholatItems.length} selesai`
                  : activeTab === 'qunut'
                    ? `${qunutCompleted}/${QUNUT_ITEMS.length} selesai`
                    : `${tahlilCompleted}/${activeTahlilItems.length} selesai`}
              </span>
            )}
          </header>

          <main className="px-3 sm:px-0 space-y-4 sm:space-y-5">
            {activeTab === 'settings' ? (
              <SettingsView
                showMeaning={showMeaning}
                onToggleMeaning={() => setShowMeaning((v) => !v)}
                showLatin={showLatin}
                onToggleLatin={() => setShowLatin((v) => !v)}
                arabicSize={arabicSize}
                onChangeArabicSize={setArabicSize}
                readerLayout={readerLayout}
                onChangeReaderLayout={setReaderLayout}
                darkMode={darkMode}
                onToggleDarkMode={() => setDarkMode((v) => !v)}
                totalCompleted={totalCompleted}
                totalItems={totalItemsCount}
                onResetAll={handleResetAll}
              />
            ) : (
              <>
                {activeTab === 'sholat' && (
                  <div className="grid grid-cols-2 gap-2 sm:inline-flex sm:items-center">
                    <button
                      type="button"
                      onClick={() => handleJumpToSholatItem('section-wirid-start')}
                      className="px-3 py-2 min-h-[40px] rounded-xl bg-white dark:bg-[#171A18] border border-[#D7EDE2] dark:border-[#26302B] text-xs font-semibold text-[#0D946E] dark:text-[#34D399] hover:border-[#0FA97F] truncate cursor-pointer"
                    >
                      1. Wirid &amp; Dzikir (15)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleJumpToSholatItem('section-doa-start')}
                      className="px-3 py-2 min-h-[40px] rounded-xl bg-white dark:bg-[#171A18] border border-[#D7EDE2] dark:border-[#26302B] text-xs font-semibold text-[#0D946E] dark:text-[#34D399] hover:border-[#0FA97F] truncate cursor-pointer"
                    >
                      2. Doa Sholat (13)
                    </button>
                  </div>
                )}

                {activeTab === 'tahlil' && (
                  <div
                    role="group"
                    aria-label="Pilih versi bacaan Tahlil"
                    className="grid grid-cols-2 gap-2 bg-white dark:bg-[#171A18] border border-[#E6F3ED] dark:border-[#242B27] rounded-2xl p-1.5 sm:inline-grid sm:w-80"
                  >
                    <button
                      type="button"
                      onClick={() => setTahlilVersion('nu')}
                      aria-pressed={tahlilVersion === 'nu'}
                      className={`px-3 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-colors truncate cursor-pointer ${
                        tahlilVersion === 'nu'
                          ? 'bg-[#0FA97F] text-white'
                          : 'text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9]'
                      }`}
                    >
                      NU Online
                    </button>
                    <button
                      type="button"
                      onClick={() => setTahlilVersion('madura')}
                      aria-pressed={tahlilVersion === 'madura'}
                      className={`px-3 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-colors truncate cursor-pointer ${
                        tahlilVersion === 'madura'
                          ? 'bg-[#0FA97F] text-white'
                          : 'text-[#5B6B64] dark:text-[#9CA3AF] hover:text-[#1E2925] dark:hover:text-[#F2EFE9]'
                      }`}
                    >
                      Madura
                    </button>
                  </div>
                )}

                {activeTab === 'sholat' ? (
                  <div className="space-y-8">
                    <section id="section-wirid-start" className="space-y-4 scroll-mt-4">
                      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#DCECE4] dark:border-[#242B27]">
                        <h2 className="text-base sm:text-lg font-bold text-[#0D946E] dark:text-[#34D399]">
                          Bagian 1 · Wirid &amp; Dzikir
                        </h2>
                        <span className="text-xs text-[#5B6B64] dark:text-[#9CA3AF] tabular-nums">
                          15 Bacaan
                        </span>
                      </div>

                      {readerLayout === 'plain' ? (
                        <PlainArabicList
                          items={WIRID_ITEMS}
                          showMeaning={showMeaning}
                          arabicSize={arabicSize}
                        />
                      ) : (
                        <div className="space-y-4">
                          {WIRID_ITEMS.map((item) => (
                            <PrayerCard
                              key={item.id}
                              item={item}
                              count={counts[item.id] ?? 0}
                              onIncrement={handleIncrement}
                              onDecrement={handleDecrement}
                              onResetItem={handleResetItem}
                              showMeaning={showMeaning}
                              showLatin={showLatin}
                              arabicSize={arabicSize}
                            />
                          ))}
                        </div>
                      )}
                    </section>

                    <section id="section-doa-start" className="space-y-4 scroll-mt-4">
                      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#DCECE4] dark:border-[#242B27]">
                        <h2 className="text-base sm:text-lg font-bold text-[#0D946E] dark:text-[#34D399]">
                          Bagian 2 · Doa Setelah Sholat Fardhu
                        </h2>
                        <span className="text-xs text-[#5B6B64] dark:text-[#9CA3AF] tabular-nums">
                          13 Rangkaian
                        </span>
                      </div>

                      {readerLayout === 'plain' ? (
                        <PlainArabicList
                          items={DOA_ITEMS}
                          showMeaning={showMeaning}
                          arabicSize={arabicSize}
                        />
                      ) : (
                        <div className="space-y-4">
                          {DOA_ITEMS.map((item) => (
                            <PrayerCard
                              key={item.id}
                              item={item}
                              count={counts[item.id] ?? 0}
                              onIncrement={handleIncrement}
                              onDecrement={handleDecrement}
                              onResetItem={handleResetItem}
                              showMeaning={showMeaning}
                              showLatin={showLatin}
                              arabicSize={arabicSize}
                            />
                          ))}
                        </div>
                      )}
                    </section>
                  </div>
                ) : readerLayout === 'plain' ? (
                  <PlainArabicList
                    items={activeTab === 'qunut' ? QUNUT_ITEMS : activeTahlilItems}
                    showMeaning={showMeaning}
                    arabicSize={arabicSize}
                  />
                ) : (
                  <div className="space-y-4">
                    {(activeTab === 'qunut' ? QUNUT_ITEMS : activeTahlilItems).map((item) => (
                      <PrayerCard
                        key={item.id}
                        item={item}
                        count={counts[item.id] ?? 0}
                        onIncrement={handleIncrement}
                        onDecrement={handleDecrement}
                        onResetItem={handleResetItem}
                        showMeaning={showMeaning}
                        showLatin={showLatin}
                        arabicSize={arabicSize}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      )}

      <BottomNav activeTab={activeTab} onChangeTab={handleChangeTab} />
    </div>
  );
}
