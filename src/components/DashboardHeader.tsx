import {Download, Moon, Sun, WifiOff} from 'lucide-react';

interface DashboardHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isOnline: boolean;
  showInstallButton: boolean;
  onOpenInstall: () => void;
}

export function DashboardHeader({
  isDark,
  onToggleTheme,
  isOnline,
  showInstallButton,
  onOpenInstall,
}: DashboardHeaderProps) {
  return (
    <header className="ios-glass-strong sticky top-0 z-30 border-b border-black/8 pt-[env(safe-area-inset-top)] dark:border-white/12">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2.5 px-3.5 sm:h-16 sm:gap-4 sm:px-6 lg:h-[68px] lg:px-8">
        {/* Brand title */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-black/8 shadow-xs sm:h-10 sm:w-10 sm:rounded-2xl lg:h-11 lg:w-11 dark:ring-white/20">
            <img
              src="/assets/aistudio/Dreamy_Watercolor_Planet_Galaxy_4fb16ad4.png"
              alt="أيقونة تطبيق أسماء الله الحسنى"
              className="h-full w-full scale-[1.22] object-cover object-center"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display truncate text-base font-bold text-[#181420] dark:text-[#F8F7FC] sm:text-lg lg:text-xl">
              أسماء الله الحسنى
            </h1>
            <p className="hidden truncate text-[11px] font-medium text-[#5A526B] dark:text-[#D4CFE3] sm:block lg:text-xs">
              شرح الإمام ابن القيم الجوزية
            </p>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {!isOnline && (
            <span
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#FFB4A0] px-2.5 text-xs font-semibold text-[#181420] sm:h-10"
              title="يعمل التطبيق بالكامل بدون إنترنت"
            >
              <WifiOff className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">وضع عدم الاتصال</span>
            </span>
          )}

          {showInstallButton && (
            <button
              type="button"
              onClick={onOpenInstall}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#76DDFF] px-3 text-xs font-bold text-[#181420] shadow-xs transition hover:brightness-105 sm:h-10 sm:rounded-2xl sm:px-3.5"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">تثبيت التطبيق</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
            title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            className={`inline-flex h-9 min-w-[38px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-bold text-[#181420] shadow-xs transition hover:brightness-105 sm:h-10 sm:rounded-2xl sm:px-3.5 ${
              isDark ? 'bg-[#FFF653]' : 'bg-[#D1BFF3]'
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
