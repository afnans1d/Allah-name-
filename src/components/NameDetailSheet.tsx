import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Compass,
  HeartHandshake,
  NotebookPen,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {HOW_TO_PRACTICE_BY_ID} from '../data/howToPracticeData';
import {ALL_DIVINE_NAMES} from '../data/namesData';
import {SPRING_SWATCHES} from '../data/springPalette';
import type {DivineNameEntry} from '../types/names';

interface NameDetailSheetProps {
  entry: DivineNameEntry | null;
  isRead: boolean;
  isFavorite: boolean;
  note: string;
  hasPrev: boolean;
  hasNext: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectEntryId: (id: string) => void;
  onToggleRead: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onSaveNote: (id: string, value: string) => void;
}

/** Strips redundant leading Arabic/Latin numerals like "١ - " or "2- " from headings */
function cleanHeading(heading: string): string {
  return heading.replace(/^[٠-٩\d]+\s*[-–—.]\s*/, '').trim();
}

function toArabicNum(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/\d/g, (d) => digits[Number(d)]);
}

/** Splits Quranic verse text from trailing [Surah: ayah] citation and cleans * separators */
function parseVerse(raw: string): {text: string; ref: string | null} {
  const match = raw.match(/^(.*?)\s*\[([^\]]+)\]\s*$/);
  const rawText = (match ? match[1] : raw).trim();
  const cleanText = rawText.replace(/\s*\*\s*/g, ' ۝ ');
  return {
    text: cleanText,
    ref: match ? match[2].trim() : null,
  };
}

/**
 * Formats scholarly Arabic prose with magazine-grade visual hierarchy:
 * - Highlights inline Quranic verses `﴿...﴾` in refined serif
 * - Softens bracketed book citations `[مدارج السالكين: ١/٥٦]`
 */
function renderRichParagraph(text: string): ReactNode[] {
  const pattern = /(﴿[^﴾]+﴾|\[[^\]]+\])/g;
  const parts = text.split(pattern);
  return parts.map((part, idx) => {
    if (part.startsWith('﴿') && part.endsWith('﴾')) {
      return (
        <span
          key={idx}
          className="font-editorial font-bold text-[#111116] dark:text-white"
        >
          {part}
        </span>
      );
    }
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline text-[13px] font-medium text-[#71717A] dark:text-[#9898A2]"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function NameDetailSheet({
  entry,
  isRead,
  isFavorite,
  note,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
  onSelectEntryId,
  onToggleRead,
  onToggleFavorite,
  onSaveNote,
}: NameDetailSheetProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);

  const adjacent = useMemo(() => {
    if (!entry) return {prev: null, next: null};
    const idx = ALL_DIVINE_NAMES.findIndex((i) => i.id === entry.id);
    return {
      prev: idx > 0 ? ALL_DIVINE_NAMES[idx - 1] : null,
      next:
        idx >= 0 && idx < ALL_DIVINE_NAMES.length - 1
          ? ALL_DIVINE_NAMES[idx + 1]
          : null,
    };
  }, [entry]);

  useEffect(() => {
    if (!entry) return;

    setReadProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasNext) {
        onNext();
      } else if (event.key === 'ArrowRight' && hasPrev) {
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [entry, hasNext, hasPrev, onClose, onNext, onPrev]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.max(0, (el.scrollTop / max) * 100)));
  };

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <AnimatePresence>
      {entry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-sheet-title"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5 lg:p-6"
        >
          {/* Scrim */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-md dark:bg-black/80"
          />

          {/* Pure White / Pure Black Apple Books Editorial Sheet */}
          <motion.div
            key={entry.id}
            initial={{opacity: 0, y: 34, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 24, scale: 0.97}}
            transition={{type: 'spring', stiffness: 360, damping: 32}}
            className="ios-sheet-surface relative z-10 flex max-h-[95dvh] w-full flex-col overflow-hidden rounded-t-[32px] sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-[34px] md:max-w-3xl lg:max-h-[89dvh] lg:max-w-[920px] lg:rounded-[36px]"
          >
            {(() => {
              const swatch = SPRING_SWATCHES[entry.colorKey];
              const practiceSteps = HOW_TO_PRACTICE_BY_ID[entry.id] ?? [];

              return (
                <>
                  {/* Mobile Grab Handle */}
                  <div className="flex justify-center pt-2.5 pb-0.5 sm:hidden">
                    <span
                      aria-hidden="true"
                      className="h-1 w-10 rounded-full bg-black/15 dark:bg-white/25"
                    />
                  </div>

                  {/* Sticky Reading Header */}
                  <div className="relative flex items-center justify-between gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="إغلاق الشرح"
                        className="ios-control-btn flex h-10 w-10 items-center justify-center rounded-full text-[#111116] dark:text-[#F5F5F7]"
                      >
                        <X className="h-5 w-5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleRead(entry.id)}
                        className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold whitespace-nowrap transition duration-150 active:scale-[0.95] ${
                          isRead
                            ? `${swatch.cardBg} text-[#111116] shadow-xs`
                            : 'ios-control-btn text-[#111116] dark:text-[#F5F5F7]'
                        }`}
                      >
                        <Check className="h-4 w-4 shrink-0" />
                        <span>{isRead ? 'تمت القراءة' : 'تحديد كمقروء'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(entry.id)}
                        aria-label={
                          isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'
                        }
                        className={`flex h-10 w-10 items-center justify-center rounded-full transition duration-150 active:scale-[0.92] ${
                          isFavorite
                            ? 'bg-[#FF2D55] text-white shadow-xs'
                            : 'ios-control-btn text-[#111116] dark:text-[#F5F5F7]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isFavorite ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    {/* Grouped Prev / Next capsule */}
                    <div className="flex items-center rounded-full bg-black/[0.06] p-0.5 dark:bg-white/[0.10]">
                      <button
                        type="button"
                        onClick={onPrev}
                        disabled={!hasPrev}
                        aria-label="الاسم السابق"
                        className="inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-bold text-[#111116] transition hover:bg-white/80 disabled:opacity-30 sm:px-3 dark:text-[#F5F5F7] dark:hover:bg-white/15"
                      >
                        <ArrowRight className="h-4 w-4" />
                        <span className="hidden sm:inline">السابق</span>
                      </button>
                      <span
                        aria-hidden="true"
                        className="h-4 w-px bg-black/10 dark:bg-white/15"
                      />
                      <button
                        type="button"
                        onClick={onNext}
                        disabled={!hasNext}
                        aria-label="الاسم التالي"
                        className="inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-bold text-[#111116] transition hover:bg-white/80 disabled:opacity-30 sm:px-3 dark:text-[#F5F5F7] dark:hover:bg-white/15"
                      >
                        <span className="hidden sm:inline">التالي</span>
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Live Reading Progress Track */}
                    <div className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-black/[0.05] dark:bg-white/[0.08]">
                      <div
                        className="h-full origin-right transition-[width] duration-150 ease-out"
                        style={{
                          width: `${readProgress}%`,
                          backgroundColor: swatch.hex,
                        }}
                      />
                    </div>
                  </div>

                  {/* Scrollable Magazine-Style Story Body */}
                  <div
                    ref={scrollContainerRef}
                    onScroll={handleScroll}
                    className="overflow-x-hidden overflow-y-auto px-4 pt-4 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-6 lg:px-12 lg:pt-8"
                  >
                    <div className="mx-auto max-w-[740px]">
                      {/* Vibrant Full-Color iOS Story Hero */}
                      <div
                        className={`ios-vibrant-card relative overflow-hidden rounded-[28px] border p-6 text-center sm:rounded-[34px] sm:p-10 ${swatch.cardBg} ${swatch.cardBorder}`}
                      >
                        <h2
                          id="detail-sheet-title"
                          className="font-display text-balance pb-1 text-[30px] leading-[1.48] font-bold tracking-tight text-[#111116] sm:text-[42px] lg:text-[48px]"
                        >
                          {entry.title}
                        </h2>

                        <p className="font-editorial mx-auto mt-4 max-w-[54ch] text-[16px] leading-[1.9] font-medium text-[#111116]/88 sm:mt-5 sm:text-[18.5px]">
                          {entry.essence}
                        </p>

                        {/* Clean interactive quick jumps */}
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                          {practiceSteps.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                scrollToSection(`practice-${entry.id}`)
                              }
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#111116] px-5 text-xs font-bold whitespace-nowrap text-white shadow-sm transition hover:opacity-90 active:scale-[0.96]"
                            >
                              <Compass className="h-3.5 w-3.5 shrink-0" />
                              <span>كيف أعمل بهذا الاسم؟</span>
                              <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                            </button>
                          )}

                          {entry.counterparts &&
                            entry.counterparts.map((cp) => (
                              <button
                                key={cp.id}
                                type="button"
                                onClick={() => onSelectEntryId(cp.id)}
                                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white/75 px-4 text-xs font-bold whitespace-nowrap text-[#111116] shadow-xs transition hover:bg-white active:scale-[0.96]"
                              >
                                <ArrowLeftRight className="h-3.5 w-3.5 opacity-80" />
                                <span>
                                  {cp.relation === 'مقابل'
                                    ? 'المقابل:'
                                    : 'يقترن بـ:'}{' '}
                                  {cp.label}
                                </span>
                                <ArrowLeft className="h-3.5 w-3.5 opacity-70" />
                              </button>
                            ))}
                        </div>
                      </div>

                      {/* Illuminated Quranic Verses Showcase */}
                      {entry.verses.length > 0 && (
                        <section
                          className={`mt-7 rounded-[26px] border p-5 text-center sm:mt-8 sm:p-7 ${swatch.verseBg} ${swatch.verseBorder}`}
                          aria-label="الشواهد القرآنية"
                        >
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111116]/70 dark:text-white/70">
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>من آيات الكتاب</span>
                          </div>
                          <div className="mt-4 space-y-4 divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                            {entry.verses.map((verse, idx) => {
                              const parsed = parseVerse(verse);
                              return (
                                <blockquote
                                  key={idx}
                                  className={idx > 0 ? 'pt-4' : ''}
                                >
                                  <p className="font-editorial text-[19px] leading-[2.05] font-bold text-[#111116] sm:text-[22px] dark:text-[#F5F5F7]">
                                    ﴿ {parsed.text} ﴾
                                  </p>
                                  {parsed.ref && (
                                    <footer className="mt-1.5 text-xs font-semibold text-[#71717A] dark:text-[#A1A1AA]">
                                      {parsed.ref}
                                    </footer>
                                  )}
                                </blockquote>
                              );
                            })}
                          </div>
                        </section>
                      )}

                      {/* Full-Text Chapter Jump Index (zero horizontal clipping) */}
                      {entry.sections.length > 2 && (
                        <nav
                          aria-label="فهرس محاور الشرح"
                          className="mt-7 sm:mt-8"
                        >
                          <p className="mb-2.5 text-xs font-bold text-[#71717A] dark:text-[#9898A2]">
                            محاور القراءة ({toArabicNum(entry.sections.length)})
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {entry.sections.map((section, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  scrollToSection(`section-${entry.id}-${idx}`)
                                }
                                className={`flex items-start gap-2.5 rounded-[18px] px-3.5 py-2.5 text-right text-[13px] leading-snug font-bold transition hover:brightness-95 active:scale-[0.98] ${swatch.pillBg} text-[#111116] dark:text-[#F5F5F7]`}
                              >
                                <span
                                  className={`tabular-nums mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-[#111116] ${swatch.cardBg}`}
                                >
                                  {toArabicNum(idx + 1)}
                                </span>
                                <span className="min-w-0 flex-1 break-words">
                                  {cleanHeading(section.heading)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </nav>
                      )}

                      {/* Magazine-Grade Editorial Chapters — Clean Open Rhythm, Zero Double Numbering */}
                      <section
                        className="mt-8 divide-y divide-black/[0.07] sm:mt-10 dark:divide-white/[0.10]"
                        aria-label="شرح الاسم من المرجع وأقوال العلماء"
                      >
                        {entry.sections.map((section, idx) => {
                          const title = cleanHeading(section.heading);
                          const paragraphs = section.body
                            .split(/\n{2,}/)
                            .map((p) => p.trim())
                            .filter(Boolean);
                          const hasExternalAttribution =
                            section.source != null &&
                            /(السعدي|البدر|عثيمين|السبت|الهراس|الدرر السنية|الخطابي|البيهقي)/.test(
                              section.source,
                            );

                          return (
                            <article
                              key={idx}
                              id={`section-${entry.id}-${idx}`}
                              className={`scroll-mt-20 ${idx > 0 ? 'pt-9' : ''} pb-9`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`tabular-nums mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px] text-xs font-bold text-[#111116] shadow-xs ${swatch.cardBg}`}
                                >
                                  {toArabicNum(idx + 1)}
                                </span>
                                <h3 className="font-display text-balance pb-0.5 text-[22px] leading-[1.52] font-bold text-[#111116] sm:text-[26px] dark:text-[#F5F5F7]">
                                  {title}
                                </h3>
                              </div>

                              <div className="mt-5 space-y-4 text-[16px] leading-[2.05] text-[#26262C] sm:text-[17.5px] sm:leading-[2.1] dark:text-[#DEDEE6]">
                                {paragraphs.map((paragraph, pIdx) => {
                                  const isBulletLine =
                                    /^[أابجدهوز]\s*[–—-]/.test(paragraph);
                                  return (
                                    <p
                                      key={pIdx}
                                      className={`whitespace-pre-line ${
                                        isBulletLine
                                          ? `rounded-[18px] px-4 py-3.5 sm:px-5 ${swatch.pillBg}`
                                          : ''
                                      }`}
                                    >
                                      {renderRichParagraph(paragraph)}
                                    </p>
                                  );
                                })}
                              </div>

                              {/* Featured Vibrant Pull-Quote */}
                              {section.quote && (
                                <blockquote
                                  className={`ios-vibrant-card mt-6 rounded-[24px] border p-5 sm:rounded-[26px] sm:p-7 ${swatch.cardBg} ${swatch.cardBorder}`}
                                >
                                  <p className="font-editorial text-[17px] leading-[1.95] font-bold text-[#111116] sm:text-[19px]">
                                    «{section.quote}»
                                  </p>
                                  {section.source && (
                                    <footer
                                      className={`mt-3 text-xs font-bold ${swatch.accentText}`}
                                    >
                                      {hasExternalAttribution
                                        ? `— ${section.source}`
                                        : `— الإمام ابن القيم · ${section.source}`}
                                    </footer>
                                  )}
                                </blockquote>
                              )}

                              {!section.quote && section.source && (
                                <p className="mt-4 text-xs font-semibold text-[#71717A] dark:text-[#9898A2]">
                                  المصدر: {section.source}
                                </p>
                              )}
                            </article>
                          );
                        })}
                      </section>

                      {/* Vibrant Interactive Practical Guide: كيف أعمل بهذا الاسم؟ */}
                      {practiceSteps.length > 0 && (
                        <section
                          id={`practice-${entry.id}`}
                          aria-label="كيف أعمل بهذا الاسم"
                          className={`ios-vibrant-card scroll-mt-20 mt-2 rounded-[28px] border p-5 sm:rounded-[32px] sm:p-7 ${swatch.cardBg} ${swatch.cardBorder}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#111116] shadow-xs">
                              <Compass className="h-5 w-5" />
                            </span>
                            <div>
                              <h3 className="font-display text-xl font-bold text-[#111116] sm:text-2xl">
                                كيف أعمل بهذا الاسم؟
                              </h3>
                              <p className="text-xs font-bold text-[#111116]/70">
                                خطوات عملية للتعبّد به في حياتك اليومية
                              </p>
                            </div>
                          </div>

                          <ol className="mt-5 space-y-2.5">
                            {practiceSteps.map((step, sIdx) => (
                              <li
                                key={sIdx}
                                className="flex items-start gap-3 rounded-[20px] bg-white/82 p-4 text-[15px] leading-[1.85] font-semibold text-[#111116] shadow-xs sm:text-[15.5px]"
                              >
                                <span className="tabular-nums mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111116] text-xs font-bold text-white">
                                  {sIdx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </section>
                      )}

                      {/* Warm Contrasting Spiritual Fruit */}
                      <section
                        aria-label="ثمرة الإيمان بالاسم"
                        className={`mt-5 rounded-[26px] border p-5 sm:p-6 ${
                          entry.colorKey === 'butter' || entry.colorKey === 'sun'
                            ? 'border-[#FFB6CF]/60 bg-[#FFF0F5] dark:border-[#FFB6CF]/30 dark:bg-[#2B141E]'
                            : 'border-[#FFE985]/70 bg-[#FFFBE5] dark:border-[#FFE985]/30 dark:bg-[#26210C]'
                        }`}
                      >
                        <h3 className="flex items-center gap-2 text-sm font-bold text-[#111116] dark:text-[#F5F5F7]">
                          <HeartHandshake className="h-4 w-4 text-[#111116] dark:text-[#FFE985]" />
                          <span>ثمرة الإيمان والتعبّد بهذا الاسم</span>
                        </h3>
                        <p className="font-editorial mt-2.5 text-[16px] leading-[1.9] font-medium text-[#111116] sm:text-[17px] dark:text-[#F5F5F7]">
                          {entry.spiritualFruit}
                        </p>
                      </section>

                      {/* Personal Offline Reflection Note */}
                      <section
                        aria-label="التأمل الشخصي المحفوظ محليًا"
                        className="mt-8"
                      >
                        <label
                          htmlFor={`note-${entry.id}`}
                          className="flex items-center justify-between px-1 text-sm font-bold text-[#111116] dark:text-[#F5F5F7]"
                        >
                          <span className="flex items-center gap-2">
                            <NotebookPen className="h-4 w-4 text-[#007AFF] dark:text-[#0A84FF]" />
                            <span>تأمّلك الشخصي في هذا الاسم</span>
                          </span>
                          <span className="text-xs font-medium text-[#71717A] dark:text-[#9898A2]">
                            يُحفظ تلقائيًا بدون إنترنت
                          </span>
                        </label>
                        <textarea
                          id={`note-${entry.id}`}
                          rows={3}
                          value={note}
                          onChange={(e) => onSaveNote(entry.id, e.target.value)}
                          placeholder="دوّن أثر هذا الاسم في قلبك ودعائك..."
                          className="mt-2.5 w-full rounded-[22px] border border-black/10 bg-[#F5F5F7] p-4 text-[15px] leading-relaxed text-[#111116] placeholder-[#8E8E98] transition focus:border-[#007AFF] focus:bg-white focus:ring-2 focus:ring-[#007AFF]/20 focus:outline-none dark:border-white/12 dark:bg-[#141418] dark:text-[#F5F5F7] dark:placeholder-[#71717A] dark:focus:border-[#0A84FF] dark:focus:bg-[#1A1A20]"
                        />
                      </section>

                      {/* Next / Previous Chapter Story Cards */}
                      {(adjacent.prev || adjacent.next) && (
                        <div className="mt-8 grid grid-cols-1 gap-3 border-t border-black/[0.07] pt-6 sm:grid-cols-2 dark:border-white/[0.10]">
                          {adjacent.prev ? (
                            <button
                              type="button"
                              onClick={() => onSelectEntryId(adjacent.prev!.id)}
                              className={`ios-vibrant-card flex items-center justify-between gap-3 rounded-[22px] border p-4 text-right transition hover:-translate-y-0.5 active:scale-[0.98] ${SPRING_SWATCHES[adjacent.prev.colorKey].cardBg} ${SPRING_SWATCHES[adjacent.prev.colorKey].cardBorder}`}
                            >
                              <div className="min-w-0">
                                <span className="block text-[11px] font-bold text-[#111116]/65">
                                  الاسم السابق
                                </span>
                                <span className="font-display mt-0.5 block pb-0.5 text-lg leading-[1.5] font-bold text-[#111116]">
                                  {adjacent.prev.title}
                                </span>
                              </div>
                              <ArrowRight className="h-5 w-5 shrink-0 text-[#111116]" />
                            </button>
                          ) : (
                            <div />
                          )}

                          {adjacent.next && (
                            <button
                              type="button"
                              onClick={() => onSelectEntryId(adjacent.next!.id)}
                              className={`ios-vibrant-card flex items-center justify-between gap-3 rounded-[22px] border p-4 text-right transition hover:-translate-y-0.5 active:scale-[0.98] ${SPRING_SWATCHES[adjacent.next.colorKey].cardBg} ${SPRING_SWATCHES[adjacent.next.colorKey].cardBorder}`}
                            >
                              <div className="min-w-0">
                                <span className="block text-[11px] font-bold text-[#111116]/65">
                                  الاسم التالي
                                </span>
                                <span className="font-display mt-0.5 block pb-0.5 text-lg leading-[1.5] font-bold text-[#111116]">
                                  {adjacent.next.title}
                                </span>
                              </div>
                              <ArrowLeft className="h-5 w-5 shrink-0 text-[#111116]" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
