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
      {/* Progress Bento Widget — Crisp White, smart sizing across Mobile, iPad & Mac */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-black/8 bg-white p-4 shadow-[0_14px_34px_-16px_rgba(24,20,32,0.12)] sm:rounded-[28px] sm:p-6 lg:rounded-[30px] lg:p-7 dark:border-white/45 dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#5A526B] sm:text-sm">
              تقدّم القراءة والتدبّر
            </p>
            <div className="tabular-nums mt-1 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold text-[#181420] sm:text-3xl lg:text-4xl">
                {readNamesCount}
              </span>
              <span className="text-xs font-semibold text-[#4D4759] sm:text-sm">
                / {TOTAL_NAMES_COUNT} اسمًا
              </span>
            </div>

            <dl className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-[#181420] sm:mt-4 sm:gap-2 sm:text-xs">
              <div className="rounded-xl bg-[#76DDFF] px-2.5 py-1 font-semibold sm:px-3 sm:py-1.5">
                <dt className="inline">الصفحات: </dt>
                <dd className="tabular-nums inline font-bold">
                  {totalEntriesCount}
                </dd>
              </div>
              <div className="rounded-xl bg-[#FFDAE1] px-2.5 py-1 font-semibold sm:px-3 sm:py-1.5">
                <dt className="inline">المفضلة: </dt>
                <dd className="tabular-nums inline font-bold">
                  {favoritesCount}
                </dd>
              </div>
              <div className="rounded-xl bg-[#BCDF45] px-2.5 py-1 font-semibold sm:px-3 sm:py-1.5">
                <dt className="inline">التأمّلات: </dt>
                <dd className="tabular-nums inline font-bold">
                  {notesCount}
                </dd>
              </div>
            </dl>
          </div>

          {/* Solid Color Progress Ring */}
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#F5F4F8] sm:h-24 sm:w-24">
            <svg
              className="h-20 w-20 -rotate-90 sm:h-24 sm:w-24"
              viewBox="0 0 84 84"
              aria-hidden="true"
            >
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                strokeWidth="7"
                className="stroke-black/10"
              />
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                stroke="#F86C0D"
                className="transition-all duration-500"
              />
            </svg>
            <span className="tabular-nums absolute text-xs font-bold text-[#181420] sm:text-sm">
              {progressPercentage}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
