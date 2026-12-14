import {ArrowLeftRight, Bookmark, Check, NotebookPen} from 'lucide-react';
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

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] border p-3.5 transition-all duration-200 sm:rounded-[26px] sm:p-5 ${swatch.cardBg} ${swatch.cardHover} ${swatch.cardBorder} shadow-[0_10px_26px_-14px_rgba(24,20,32,0.16)] dark:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.45)] hover:-translate-y-1`}
    >
      {/* Top row: quick actions */}
      <div className="flex items-center justify-end gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleRead(entry.id);
          }}
          aria-label={isRead ? 'إلغاء تحديد كمقروء' : 'تحديد كمقروء'}
          title={isRead ? 'تمت القراءة' : 'تحديد كمقروء'}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
            isRead
              ? 'bg-[#181420] text-white shadow-xs'
              : 'bg-white/60 text-[#181420] hover:bg-white/90'
          }`}
        >
          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.4} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(entry.id);
          }}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          title={isFavorite ? 'في المفضلة' : 'حفظ في المفضلة'}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
            isFavorite
              ? 'bg-white text-[#E11D48] shadow-xs'
              : 'bg-white/60 text-[#181420] hover:bg-white/90'
          }`}
        >
          <Bookmark
            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
            fill={isFavorite ? 'currentColor' : 'none'}
            strokeWidth={2}
          />
        </button>
      </div>

      {/* Title row + direct counterpart jump link right beside it */}
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1.5 sm:mt-3 sm:gap-x-3">
        <button
          type="button"
          onClick={() => onSelect(entry)}
          className="text-right focus:outline-none"
        >
          <h3 className="font-display text-[19px] leading-snug font-bold text-[#181420] sm:text-[25px] xl:text-[26px]">
            {entry.title}
          </h3>
        </button>

        {entry.counterparts && entry.counterparts.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {entry.counterparts.slice(0, 2).map((cp) => (
              <button
                key={cp.id}
                type="button"
                onClick={() => onSelectById(cp.id)}
                title={`الانتقال إلى صفحة شرح اسم الله ${cp.label}`}
                className="inline-flex items-center gap-1 rounded-lg bg-white/65 px-2 py-0.5 text-[10.5px] font-bold text-[#181420] transition hover:bg-white sm:rounded-xl sm:px-2.5 sm:py-1 sm:text-xs"
              >
                <ArrowLeftRight className="h-2.5 w-2.5 shrink-0 opacity-75 sm:h-3 sm:w-3" />
                <span>
                  {cp.relation === 'مقابل' ? 'يقابله' : 'يقترن بـ'}{' '}
                  <span className="underline decoration-dotted underline-offset-2">
                    {cp.label}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main clickable summary & footer */}
      <button
        type="button"
        onClick={() => onSelect(entry)}
        className="mt-2 flex flex-1 flex-col justify-between text-right focus:outline-none sm:mt-2.5"
      >
        <p className="line-clamp-2 text-[12px] leading-[1.6] text-[#241E30] sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
          {entry.essence}
        </p>

        {/* Bottom quiet unboxed metadata */}
        <div className="mt-3.5 flex w-full items-center justify-between gap-1.5 border-t border-black/10 pt-2.5 text-[11px] font-semibold text-[#2A2338] sm:mt-5 sm:pt-3 sm:text-xs">
          <span className="flex min-w-0 items-center gap-1">
            <span className="truncate">{categoryLabel}</span>
            {hasNote && (
              <span
                className="inline-flex shrink-0 items-center gap-0.5 text-[#181420]"
                title="يحتوي على تأمّل محفوظ"
              >
                · <NotebookPen className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
            )}
          </span>

          <span
            className={`shrink-0 whitespace-nowrap font-bold transition-transform duration-200 group-hover:-translate-x-0.5 ${swatch.accentText}`}
          >
            الشرح ←
          </span>
        </div>
      </button>
    </article>
  );
}
