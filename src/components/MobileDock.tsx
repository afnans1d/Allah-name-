import {Bookmark, CheckCircle2, LayoutGrid} from 'lucide-react';

export type DashboardView = 'all' | 'favorites' | 'read';

interface MobileDockProps {
  activeView: DashboardView;
  onChangeView: (view: DashboardView) => void;
}

export function MobileDock({activeView, onChangeView}: MobileDockProps) {
  return (
    <nav
      aria-label="شريط التنقل السفلي"
      className="ios-glass-strong fixed right-3 bottom-[calc(0.65rem+env(safe-area-inset-bottom))] left-3 z-30 flex h-14 items-center justify-around gap-1 rounded-[22px] px-1.5 sm:right-auto sm:bottom-4 sm:left-1/2 sm:w-[360px] sm:-translate-x-1/2 sm:rounded-[24px] sm:px-2"
    >
      <button
        type="button"
        onClick={() => onChangeView('all')}
        className={`flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-[18px] text-xs font-bold transition ${
          activeView === 'all'
            ? 'bg-[#76DDFF] text-[#181420] shadow-xs'
            : 'text-[#4D4759] hover:text-[#181420] dark:text-[#D4CFE3] dark:hover:text-white'
        }`}
      >
        <LayoutGrid className="h-4 w-4 shrink-0" />
        <span>اللوحة</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeView('favorites')}
        className={`flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-[18px] text-xs font-bold transition ${
          activeView === 'favorites'
            ? 'bg-[#FFDAE1] text-[#181420] shadow-xs'
            : 'text-[#4D4759] hover:text-[#181420] dark:text-[#D4CFE3] dark:hover:text-white'
        }`}
      >
        <Bookmark className="h-4 w-4 shrink-0" />
        <span>المفضلة</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeView('read')}
        className={`flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-[18px] text-xs font-bold transition ${
          activeView === 'read'
            ? 'bg-[#BCDF45] text-[#181420] shadow-xs'
            : 'text-[#4D4759] hover:text-[#181420] dark:text-[#D4CFE3] dark:hover:text-white'
        }`}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>المقروء</span>
      </button>
    </nav>
  );
}
