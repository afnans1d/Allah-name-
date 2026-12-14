import {BookOpenCheck} from 'lucide-react';
import {useMemo, useState} from 'react';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {DashboardBento} from './components/DashboardBento';
import {DashboardHeader} from './components/DashboardHeader';
import {MobileDock, type DashboardView} from './components/MobileDock';
import {NameCard} from './components/NameCard';
import {NameDetailSheet} from './components/NameDetailSheet';
import {PWAInstallModal} from './components/PWAInstallModal';
import {ALL_DIVINE_NAMES} from './data/namesData';
import {useOnlineStatus} from './hooks/useOnlineStatus';
import {usePWAInstall} from './hooks/usePWAInstall';
import {useStudyProgress} from './hooks/useStudyProgress';
import {useTheme} from './hooks/useTheme';
import type {DivineNameEntry} from './types/names';

export default function App() {
  const {isDark, toggleTheme} = useTheme();
  const isOnline = useOnlineStatus();
  const {canInstallNatively, isInstalled, isIOS, promptInstall} =
    usePWAInstall();
  const {
    readIds,
    favoriteIds,
    notes,
    readNamesCount,
    progressPercentage,
    toggleRead,
    toggleFavorite,
    saveNote,
  } = useStudyProgress();

  const [activeView, setActiveView] = useState<DashboardView>('all');
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);

  const readSet = useMemo(() => new Set(readIds), [readIds]);
  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const filteredEntries = useMemo(() => {
    return ALL_DIVINE_NAMES.filter((entry) => {
      if (activeView === 'favorites' && !favoriteSet.has(entry.id)) {
        return false;
      }
      if (activeView === 'read' && !readSet.has(entry.id)) {
        return false;
      }
      return true;
    });
  }, [activeView, favoriteSet, readSet]);

  const selectedEntry = useMemo(
    () => ALL_DIVINE_NAMES.find((item) => item.id === selectedEntryId) ?? null,
    [selectedEntryId],
  );

  const navigationList =
    filteredEntries.length > 0 ? filteredEntries : ALL_DIVINE_NAMES;
  const currentIndex = selectedEntry
    ? navigationList.findIndex((item) => item.id === selectedEntry.id)
    : -1;

  const handleOpenEntry = (entry: DivineNameEntry) => {
    setSelectedEntryId(entry.id);
  };

  const showInstallButton = !isInstalled && (canInstallNatively || isIOS);

  return (
    <div className="relative min-h-dvh pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:pb-24">
      <AmbientBackdrop />

      <DashboardHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        isOnline={isOnline}
        showInstallButton={showInstallButton}
        onOpenInstall={() => setIsInstallModalOpen(true)}
      />

      <main className="mx-auto max-w-[1380px] space-y-4 px-3 pt-3.5 sm:space-y-5 sm:px-6 sm:pt-5 lg:space-y-6 lg:px-8 lg:pt-6">
        {activeView === 'all' && (
          <DashboardBento
            readNamesCount={readNamesCount}
            progressPercentage={progressPercentage}
            favoritesCount={favoriteIds.length}
            totalEntriesCount={ALL_DIVINE_NAMES.length}
            notesCount={Object.keys(notes).length}
          />
        )}

        {filteredEntries.length > 0 ? (
          <section
            aria-label="شبكة أسماء الله الحسنى"
            className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4 xl:gap-5"
          >
            {filteredEntries.map((entry) => (
              <NameCard
                key={entry.id}
                entry={entry}
                isRead={readSet.has(entry.id)}
                isFavorite={favoriteSet.has(entry.id)}
                hasNote={Boolean(notes[entry.id]?.trim())}
                onSelect={handleOpenEntry}
                onSelectById={setSelectedEntryId}
                onToggleFavorite={toggleFavorite}
                onToggleRead={toggleRead}
              />
            ))}
          </section>
        ) : (
          <section className="ios-glass mx-auto max-w-lg rounded-[30px] p-8 text-center">
            <BookOpenCheck className="mx-auto h-10 w-10 text-[#766F85] dark:text-[#938CA6]" />
            <h2 className="font-display mt-3 text-2xl font-bold text-[#181420] dark:text-[#F8F7FC]">
              لا توجد أسماء مطابقة حاليًا
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4D4759] dark:text-[#C8C3D6]">
              {activeView === 'favorites'
                ? 'لم تُضف أي اسم إلى المفضلة بعد. اضغط على أيقونة الحفظ في أي بطاقة لإضافتها هنا.'
                : activeView === 'read'
                  ? 'لم تحدّد أي اسم كمقروء بعد.'
                  : 'لا توجد أسماء معروضة حاليًا.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {activeView !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveView('all')}
                  className="min-h-[42px] rounded-2xl bg-black/[0.06] px-5 text-sm font-semibold text-[#181420] transition hover:bg-black/10 dark:bg-white/10 dark:text-[#F8F7FC] dark:hover:bg-white/15"
                >
                  العودة إلى لوحة الأسماء
                </button>
              )}
            </div>
          </section>
        )}
      </main>

      <MobileDock
        activeView={activeView}
        onChangeView={setActiveView}
      />

      <NameDetailSheet
        entry={selectedEntry}
        isRead={selectedEntry ? readSet.has(selectedEntry.id) : false}
        isFavorite={selectedEntry ? favoriteSet.has(selectedEntry.id) : false}
        note={selectedEntry ? (notes[selectedEntry.id] ?? '') : ''}
        hasPrev={currentIndex > 0}
        hasNext={
          currentIndex >= 0 && currentIndex < navigationList.length - 1
        }
        onClose={() => setSelectedEntryId(null)}
        onPrev={() => {
          if (currentIndex > 0) {
            setSelectedEntryId(navigationList[currentIndex - 1].id);
          }
        }}
        onNext={() => {
          if (currentIndex >= 0 && currentIndex < navigationList.length - 1) {
            setSelectedEntryId(navigationList[currentIndex + 1].id);
          }
        }}
        onSelectEntryId={setSelectedEntryId}
        onToggleRead={toggleRead}
        onToggleFavorite={toggleFavorite}
        onSaveNote={saveNote}
      />

      <PWAInstallModal
        isOpen={isInstallModalOpen}
        isIOS={isIOS}
        canInstallNatively={canInstallNatively}
        onClose={() => setIsInstallModalOpen(false)}
        onTriggerNativeInstall={promptInstall}
      />
    </div>
  );
}
