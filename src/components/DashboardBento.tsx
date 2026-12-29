import {TOTAL_NAMES_COUNT} from '../data/namesData';

interface DashboardBentoProps {
  readNamesCount: number;
  progressPercentage: number;
  favoritesCount: number;
  totalEntriesCount: number;
  notesCount: number;
}

export function DashboardBento({
  readNamesCount,
  progressPercentage,
  favoritesCount,
  totalEntriesCount,
  notesCount,
}: DashboardBentoProps) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (progressPercentage / 100) * circumference;

  return (
    <section aria-label="ملخص اللوحة اليومية">
      <div className="ios-surface-panel relative overflow-hidden rounded-[26px] p-4 sm:rounded-[30px] sm:p-6 lg:p-7">
        <div className="flex items-center justify-between gap-4 sm:gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#71717A] sm:text-sm dark:text-[#9898A2]">
              تقدّم القراءة والتدبّر
            </p>

            <div className="tabular-nums mt-1 flex items-baseline gap-2">
              <span className="font-display text-[32px] leading-none font-bold tracking-tight text-[#111116] sm:text-[40px] lg:text-[46px] dark:text-[#F5F5F7]">
                {readNamesCount}
              </span>
              <span className="text-xs font-semibold text-[#71717A] sm:text-sm dark:text-[#9898A2]">
                / {TOTAL_NAMES_COUNT} اسمًا
              </span>
            </div>

            <dl className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-bold sm:mt-4 sm:gap-2.5 sm:text-xs">
              <div className="rounded-full bg-[#69C9FF] px-3 py-1 text-[#003152] sm:px-3.5 sm:py-1.5">
                <dt className="inline">الصفحات: </dt>
                <dd className="tabular-nums inline">{totalEntriesCount}</dd>
              </div>
              <div className="rounded-full bg-[#FFB6CF] px-3 py-1 text-[#5C0D2C] sm:px-3.5 sm:py-1.5">
                <dt className="inline">المفضلة: </dt>
                <dd className="tabular-nums inline">{favoritesCount}</dd>
              </div>
              <div className="rounded-full bg-[#92E66B] px-3 py-1 text-[#143B06] sm:px-3.5 sm:py-1.5">
                <dt className="inline">التأمّلات: </dt>
                <dd className="tabular-nums inline">{notesCount}</dd>
              </div>
            </dl>
          </div>

          {/* Vibrant iOS Activity Progress Ring */}
          <div className="relative flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full bg-white shadow-xs sm:h-[96px] sm:w-[96px] dark:bg-black">
            <svg
              className="h-[80px] w-[80px] -rotate-90 sm:h-[96px] sm:w-[96px]"
              viewBox="0 0 84 84"
              aria-hidden="true"
            >
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                strokeWidth="7.5"
                className="stroke-black/[0.08] dark:stroke-white/[0.14]"
              />
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="stroke-[#007AFF] transition-all duration-500 ease-out dark:stroke-[#0A84FF]"
              />
            </svg>
            <span className="tabular-nums absolute text-xs font-bold text-[#111116] sm:text-sm dark:text-[#F5F5F7]">
              {progressPercentage}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
