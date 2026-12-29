import {BookOpenCheck} from 'lucide-react';
import {useMemo, useState} from 'react';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {DashboardBento} from './components/DashboardBento';
import {DashboardHeader} from './components/DashboardHeader';
import {MobileDock, type DashboardView} from './components/MobileDock';
import {NameCard} from './components/NameCard';
import {NameDetailSheet} from './components/NameDetailSheet';
import {ALL_DIVINE_NAMES} from './data/namesData';
import {useOnlineStatus} from './hooks/useOnlineStatus';
import {useStudyProgress} from './hooks/useStudyProgress';
import {useTheme} from './hooks/useTheme';
import type {DivineNameEntry} from './types/names';

export default function App() {
  const {isDark, toggleTheme} = useTheme();
  const isOnline = useOnlineStatus();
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

  return (
    <div className="relative min-h-dvh pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:pb-24">
      <AmbientBackdrop />

      <DashboardHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        isOnline={isOnline}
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
          <section className="ios-surface-panel mx-auto max-w-md rounded-[30px] p-8 text-center">
            <BookOpenCheck className="mx-auto h-10 w-10 text-[#71717A] dark:text-[#9898A2]" />
            <h2 className="font-display mt-3 text-2xl font-bold text-[#111116] dark:text-[#F5F5F7]">
              لا توجد أسماء مطابقة حاليًا
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#484852] dark:text-[#C7C7CF]">
              {activeView === 'favorites'
                ? 'لم تُضف أي اسم إلى المفضلة بعد. اضغط على أيقونة الحفظ في أي بطاقة لإضافتها هنا.'
                : activeView === 'read'
                  ? 'لم تحدّد أي اسم كمقروء بعد.'
                  : 'لا توجد أسماء معروضة حاليًا.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {activeView !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveView('all')}
                  className="min-h-[44px] rounded-full bg-[#007AFF] px-6 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(0,122,255,0.5)] transition hover:brightness-105 active:scale-[0.97] dark:bg-[#0A84FF]"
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
    </div>
  );
}
