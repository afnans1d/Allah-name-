import {Moon, Sun, WifiOff} from 'lucide-react';

interface DashboardHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isOnline: boolean;
}

export function DashboardHeader({
  isDark,
  onToggleTheme,
  isOnline,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 px-3 pt-[calc(0.5rem+env(safe-area-inset-top))] sm:px-6 sm:pt-3 lg:px-8">
      <div className="ios-glass-chrome mx-auto flex h-13 max-w-[1380px] items-center justify-between gap-2.5 rounded-full pr-2 pl-2 sm:h-15 sm:gap-4 sm:pr-2.5 sm:pl-2.5">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white shadow-xs ring-1 ring-black/8 sm:h-10 sm:w-10 dark:ring-white/20">
            <img
              src="/pwa-192x192.png"
              alt="أيقونة تطبيق أسماء الله الحسنى"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <h1 className="font-display truncate py-0.5 leading-[1.55] whitespace-nowrap text-[16px] font-bold tracking-tight text-[#111116] sm:text-[18px] lg:text-[19px] dark:text-[#F5F5F7]">
            أسماء الله الحسنى
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {!isOnline && (
            <span
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FFA88C] px-2.5 text-[11px] font-bold whitespace-nowrap text-[#5C1907] sm:h-10 sm:px-3 sm:text-xs"
              title="يعمل التطبيق بالكامل بدون إنترنت"
            >
              <WifiOff className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">دون اتصال</span>
            </span>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'
            }
            title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition duration-150 active:scale-[0.94] sm:h-10 sm:w-auto sm:gap-1.5 sm:px-3.5 ${
              isDark
                ? 'bg-[#FFDE47] text-[#473300] hover:brightness-105'
                : 'bg-[#C8B0FF] text-[#2A135C] hover:brightness-105'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4" />
                <span className="hidden sm:inline">نهاري</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" />
                <span className="hidden sm:inline">ليلي</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
