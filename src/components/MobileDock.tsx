import {Bookmark, CheckCircle2, LayoutGrid} from 'lucide-react';

export type DashboardView = 'all' | 'favorites' | 'read';

interface MobileDockProps {
  activeView: DashboardView;
  onChangeView: (view: DashboardView) => void;
}

const TAB_ITEMS: Array<{
  id: DashboardView;
  label: string;
  icon: typeof LayoutGrid;
}> = [
  {id: 'all', label: 'اللوحة', icon: LayoutGrid},
  {id: 'favorites', label: 'المفضلة', icon: Bookmark},
  {id: 'read', label: 'المقروء', icon: CheckCircle2},
];

export function MobileDock({activeView, onChangeView}: MobileDockProps) {
  return (
    <nav
      aria-label="شريط التنقل السفلي"
      className="fixed right-0 bottom-0 left-0 z-30 border-t-[0.5px] border-black/15 bg-white pb-[env(safe-area-inset-bottom)] dark:border-white/18 dark:bg-black"
    >
      <div className="mx-auto grid h-[50px] max-w-[520px] grid-cols-3">
        {TAB_ITEMS.map(({id, label, icon: Icon}) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeView(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-full flex-col items-center justify-center gap-[3px] transition-transform duration-150 ease-out active:scale-[0.88] ${
                isActive
                  ? 'text-[#007AFF] dark:text-[#0A84FF]'
                  : 'text-[#8E8E93] hover:text-[#636366] dark:hover:text-[#AEAEB2]'
              }`}
            >
              <Icon
                className="h-[22px] w-[22px] shrink-0"
                strokeWidth={isActive ? 2.15 : 1.7}
                fill={
                  isActive && (id === 'all' || id === 'favorites')
                    ? 'currentColor'
                    : 'none'
                }
              />
              <span
                className={`text-[10.5px] leading-none tracking-[-0.01em] whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
