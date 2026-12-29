import {ArrowLeftRight, Bookmark, Check, ChevronLeft, NotebookPen} from 'lucide-react';
import {NAME_CATEGORIES, SPRING_SWATCHES} from '../data/springPalette';
import type {DivineNameEntry} from '../types/names';

interface NameCardProps {
  entry: DivineNameEntry;
  isRead: boolean;
  isFavorite: boolean;
  hasNote: boolean;
  onSelect: (entry: DivineNameEntry) => void;
  onSelectById: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleRead: (id: string) => void;
}

export function NameCard({
  entry,
  isRead,
  isFavorite,
  hasNote,
  onSelect,
  onSelectById,
  onToggleFavorite,
  onToggleRead,
}: NameCardProps) {
  const swatch = SPRING_SWATCHES[entry.colorKey];
  const categoryLabel =
    NAME_CATEGORIES.find((cat) => cat.id === entry.category)?.label ?? '';

  const isLongTitle = entry.title.length > 16;

  return (
    <article
      className={`ios-vibrant-card group relative flex h-[218px] flex-col overflow-hidden rounded-[24px] border p-3.5 transition duration-200 ease-out sm:h-[238px] sm:rounded-[28px] sm:p-5 lg:h-[246px] ${swatch.cardBg} ${swatch.cardHover} ${swatch.cardBorder} hover:-translate-y-0.5 active:scale-[0.98]`}
    >
      {/* Top row: optional counterpart jump + circular frosted controls */}
      <div className="flex h-8 shrink-0 items-center justify-between gap-1.5 sm:h-9">
        <div className="min-w-0 flex-1">
          {entry.counterparts && entry.counterparts.length > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectById(entry.counterparts![0].id);
              }}
              title={`الانتقال إلى شرح ${entry.counterparts[0].label}`}
              className="inline-flex max-w-full items-center gap-1 rounded-full bg-white/65 px-2 py-0.5 text-[10.5px] font-bold whitespace-nowrap text-[#111116] transition hover:bg-white/95 sm:px-2.5 sm:py-1 sm:text-[11px]"
            >
              <ArrowLeftRight className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
              <span className="truncate py-0.5 leading-[1.35]">
                {entry.counterparts[0].label}
              </span>
            </button>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleRead(entry.id);
            }}
            aria-label={isRead ? 'إلغاء تحديد كمقروء' : 'تحديد كمقروء'}
            title={isRead ? 'تمت القراءة' : 'تحديد كمقروء'}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition duration-150 active:scale-[0.9] sm:h-9 sm:w-9 ${
              isRead
                ? 'bg-[#111116] text-white shadow-xs'
                : 'bg-white/65 text-[#111116] hover:bg-white/95'
            }`}
          >
            <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.6} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(entry.id);
            }}
            aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
            title={isFavorite ? 'في المفضلة' : 'حفظ في المفضلة'}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition duration-150 active:scale-[0.9] sm:h-9 sm:w-9 ${
              isFavorite
                ? 'bg-white text-[#E11D48] shadow-xs'
                : 'bg-white/65 text-[#111116] hover:bg-white/95'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5 sm:h-4 sm:w-4"
              fill={isFavorite ? 'currentColor' : 'none'}
              strokeWidth={2.2}
            />
          </button>
        </div>
      </div>

      {/* Main clickable body — zero descender clipping on Arabic display title */}
      <button
        type="button"
        onClick={() => onSelect(entry)}
        className="mt-2 flex min-h-0 flex-1 flex-col text-right focus:outline-none sm:mt-2.5"
      >
        <h3
          className={`font-display pb-1 font-bold tracking-tight text-[#111116] ${
            isLongTitle
              ? 'text-[16px] leading-[1.58] sm:text-[19px] xl:text-[21px]'
              : 'text-[20px] leading-[1.52] sm:text-[24px] xl:text-[26px]'
          }`}
        >
          {entry.title}
        </h3>

        <p
          className={`pb-0.5 text-[11.5px] leading-[1.68] font-medium text-[#111116]/80 sm:mt-1 sm:text-[13px] sm:leading-[1.68] ${
            isLongTitle ? 'line-clamp-2' : 'line-clamp-3'
          }`}
        >
          {entry.essence}
        </p>
      </button>

      {/* Pinned uniform bottom footer — full untruncated category name + read action */}
      <div className="mt-auto flex h-8 shrink-0 items-center justify-between gap-2 border-t border-black/10 pt-2 sm:h-9 sm:pt-2.5">
        <span className="flex min-w-0 items-center gap-1 text-[10.5px] font-bold text-[#111116]/70 sm:text-xs">
          <span className="whitespace-nowrap">{categoryLabel}</span>
          {hasNote && (
            <NotebookPen
              className="h-3 w-3 shrink-0 text-[#111116]/75"
              aria-label="يحتوي على تأمّل محفوظ"
            />
          )}
        </span>

        <button
          type="button"
          onClick={() => onSelect(entry)}
          className={`inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold whitespace-nowrap transition-transform duration-200 group-hover:-translate-x-0.5 sm:text-xs ${swatch.accentText}`}
        >
          <span>اقرأ</span>
          <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>
      </div>
    </article>
  );
}
