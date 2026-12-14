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
import {useEffect, useRef} from 'react';
import {HOW_TO_PRACTICE_BY_ID} from '../data/howToPracticeData';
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

  useEffect(() => {
    if (!entry) return;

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
            className="fixed inset-0 bg-black/45 backdrop-blur-md dark:bg-black/65"
          />

          {/* Liquid Glass Sheet */}
          <motion.div
            key={entry.id}
            initial={{opacity: 0, y: 28, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 24, scale: 0.98}}
            transition={{type: 'spring', stiffness: 320, damping: 30}}
            className="ios-glass-strong relative z-10 flex max-h-[93dvh] w-full flex-col overflow-hidden rounded-t-[28px] sm:max-h-[88dvh] sm:max-w-2xl sm:rounded-[30px] md:max-w-3xl lg:max-h-[86dvh] lg:max-w-4xl lg:rounded-[32px]"
          >
            {(() => {
              const swatch = SPRING_SWATCHES[entry.colorKey];
              const practiceSteps = HOW_TO_PRACTICE_BY_ID[entry.id] ?? [];
              const fruitBgClass =
                entry.colorKey === 'butter' ? 'bg-[#FFDAE1]' : 'bg-[#FFFCCB]';

              return (
                <>
                  {/* Sticky sheet top bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-black/8 px-4 py-3.5 dark:border-white/12 sm:px-6">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="إغلاق الشرح"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-black/[0.06] text-[#181420] transition hover:bg-black/10 dark:bg-white/12 dark:text-[#F8F7FC] dark:hover:bg-white/20"
                      >
                        <X className="h-5 w-5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleRead(entry.id)}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl px-3.5 text-xs font-bold transition ${
                          isRead
                            ? `${swatch.cardBg} text-[#181420] shadow-xs`
                            : 'bg-black/[0.06] text-[#363142] hover:bg-black/10 dark:bg-white/12 dark:text-[#EAE6F5] dark:hover:bg-white/20'
                        }`}
                      >
                        <Check className="h-4 w-4" />
                        <span>{isRead ? 'تمت القراءة' : 'تحديد كمقروء'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(entry.id)}
                        aria-label={
                          isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'
                        }
                        className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                          isFavorite
                            ? 'bg-[#FFDAE1] text-[#D1143F] shadow-xs'
                            : 'bg-black/[0.06] text-[#363142] hover:bg-black/10 dark:bg-white/12 dark:text-[#EAE6F5] dark:hover:bg-white/20'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isFavorite ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    {/* Prev / Next Navigation */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={onPrev}
                        disabled={!hasPrev}
                        aria-label="الاسم السابق"
                        className="inline-flex h-10 items-center gap-1 rounded-xl bg-black/[0.06] px-3 text-xs font-bold text-[#181420] transition hover:bg-black/10 disabled:opacity-35 dark:bg-white/12 dark:text-[#F8F7FC] dark:hover:bg-white/20"
                      >
                        <ArrowRight className="h-4 w-4" />
                        <span className="hidden sm:inline">السابق</span>
                      </button>
                      <button
                        type="button"
                        onClick={onNext}
                        disabled={!hasNext}
                        aria-label="الاسم التالي"
                        className="inline-flex h-10 items-center gap-1 rounded-xl bg-black/[0.06] px-3 text-xs font-bold text-[#181420] transition hover:bg-black/10 disabled:opacity-35 dark:bg-white/12 dark:text-[#F8F7FC] dark:hover:bg-white/20"
                      >
                        <span className="hidden sm:inline">التالي</span>
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable content */}
                  <div
                    ref={scrollContainerRef}
                    className="overflow-y-auto px-4 py-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-7 sm:py-6 lg:px-9 lg:py-7"
                  >
                    {/* Solid Spring Hero — Identical bright solid color in Day & Night, Zero Gradients */}
                    <div
                      className={`rounded-[22px] border p-4 sm:rounded-[26px] sm:p-6 lg:p-7 ${swatch.cardBg} ${swatch.cardBorder}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2
                          id="detail-sheet-title"
                          className="font-display text-3xl font-bold text-[#181420] sm:text-4xl lg:text-5xl"
                        >
                          {entry.title}
                        </h2>

                        <div className="flex flex-wrap items-center gap-2">
                          {practiceSteps.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                scrollToSection(`practice-${entry.id}`)
                              }
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-2xl bg-[#181420] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#2C253A]"
                            >
                              <Compass className="h-3.5 w-3.5" />
                              <span>كيف أعمل بهذا الاسم؟</span>
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          )}

                          {entry.counterparts &&
                            entry.counterparts.map((cp) => (
                              <button
                                key={cp.id}
                                type="button"
                                onClick={() => onSelectEntryId(cp.id)}
                                className="inline-flex min-h-[38px] items-center gap-2 rounded-2xl bg-white/80 px-3.5 py-1.5 text-xs font-bold text-[#181420] shadow-xs transition hover:bg-white"
                              >
                                <ArrowLeftRight className="h-3.5 w-3.5 opacity-80" />
                                <span>
                                  {cp.relation === 'مقابل'
                                    ? 'الاسم المقابل:'
                                    : 'يقترن بـ:'}{' '}
                                  {cp.label}
                                </span>
                                <ArrowLeft className="h-3.5 w-3.5 opacity-70" />
                              </button>
                            ))}
                        </div>
                      </div>

                      <p className="font-editorial mt-4 text-base leading-relaxed text-[#241E30] sm:text-lg">
                        {entry.essence}
                      </p>
                    </div>

                    {/* Quranic Evidence — Solid Butter Parchment */}
                    {entry.verses.length > 0 && (
                      <section className="mt-6" aria-label="الشواهد القرآنية">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-[#181420] dark:text-[#FFF653]">
                          <BookOpen className="h-4 w-4 text-[#F86C0D] dark:text-[#FFF653]" />
                          <span>الشواهد القرآنية في الباب</span>
                        </h3>
                        <div className="mt-3 space-y-2.5">
                          {entry.verses.map((verse, idx) => (
                            <blockquote
                              key={idx}
                              className="font-editorial rounded-2xl border border-[#E7DF86] bg-[#FFFCCB] px-4 py-3 text-base leading-loose text-[#181420] shadow-xs"
                            >
                              {verse}
                            </blockquote>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Explanation Sections */}
                    <section
                      className="mt-7 space-y-5"
                      aria-label="شرح الاسم من المرجع وأقوال العلماء"
                    >
                      {entry.sections.map((section, idx) => {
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
                          <div
                            key={idx}
                            id={`section-${entry.id}-${idx}`}
                            className="scroll-mt-4 rounded-2xl border border-black/8 bg-white/90 p-5 dark:border-white/14 dark:bg-[#1E1C31]/94 sm:p-6"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl tabular-nums text-xs font-bold text-[#181420] shadow-xs ${swatch.cardBg}`}
                              >
                                {idx + 1}
                              </span>
                              <h3 className="font-display text-xl font-bold text-[#181420] dark:text-[#F8F7FC]">
                                {section.heading}
                              </h3>
                            </div>

                            <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.9] text-[#282234] sm:text-[15.5px] sm:leading-[1.95] lg:text-[16px] lg:leading-[2] dark:text-[#ECE8F7]">
                              {paragraphs.map((paragraph, pIdx) => (
                                <p key={pIdx} className="whitespace-pre-line">
                                  {paragraph}
                                </p>
                              ))}
                            </div>

                            {section.quote && (
                              <blockquote
                                className={`mt-4 rounded-2xl border px-4 py-3.5 ${swatch.cardBg} ${swatch.cardBorder}`}
                              >
                                <p className="font-editorial text-[15px] leading-[1.85] text-[#181420]">
                                  «{section.quote}»
                                </p>
                                {section.source && (
                                  <footer
                                    className={`mt-2 text-xs font-bold ${swatch.accentText}`}
                                  >
                                    {hasExternalAttribution
                                      ? `— ${section.source}`
                                      : `— الإمام ابن القيم · ${section.source}`}
                                  </footer>
                                )}
                              </blockquote>
                            )}

                            {!section.quote && section.source && (
                              <p className="mt-3 text-xs font-medium text-[#6C647E] dark:text-[#B5AECB]">
                                المرجع: {section.source}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </section>

                    {/* Practical Application Section: كيف أعمل بهذا الاسم؟ */}
                    {practiceSteps.length > 0 && (
                      <section
                        id={`practice-${entry.id}`}
                        aria-label="كيف أعمل بهذا الاسم"
                        className={`scroll-mt-4 mt-7 rounded-2xl border p-5 sm:p-6 ${swatch.cardBg} ${swatch.cardBorder}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/85 text-[#181420]">
                            <Compass className="h-4 w-4" />
                          </span>
                          <h3 className="font-display text-xl font-bold text-[#181420]">
                            كيف أعمل بهذا الاسم؟
                          </h3>
                        </div>

                        <ol className="mt-4 space-y-3">
                          {practiceSteps.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className="flex items-start gap-3 rounded-2xl bg-white/75 p-3.5 text-[15px] leading-relaxed font-medium text-[#181420]"
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#181420] tabular-nums text-xs font-bold text-white">
                                {sIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </section>
                    )}

                    {/* Spiritual Fruit — Complementary Solid Spring Color */}
                    <section
                      aria-label="ثمرة الإيمان بالاسم"
                      className={`mt-5 rounded-2xl border border-black/8 p-5 ${fruitBgClass}`}
                    >
                      <h3 className="flex items-center gap-2 text-sm font-bold text-[#181420]">
                        <HeartHandshake className="h-4 w-4" />
                        <span>ثمرة الإيمان والتعبّد بهذا الاسم</span>
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#181420]">
                        {entry.spiritualFruit}
                      </p>
                    </section>

                    {/* Personal Offline Reflection Note */}
                    <section
                      aria-label="التأمل الشخصي المحفوظ محليًا"
                      className="mt-6 pb-2"
                    >
                      <label
                        htmlFor={`note-${entry.id}`}
                        className="flex items-center justify-between text-sm font-bold text-[#181420] dark:text-[#F8F7FC]"
                      >
                        <span className="flex items-center gap-2">
                          <NotebookPen className="h-4 w-4 text-[#B4B600] dark:text-[#EEFF7C]" />
                          <span>تأمّلك الشخصي في هذا الاسم</span>
                        </span>
                        <span className="text-xs font-normal text-[#6C647E] dark:text-[#B5AECB]">
                          يُحفظ تلقائيًا بدون إنترنت
                        </span>
                      </label>
                      <textarea
                        id={`note-${entry.id}`}
                        rows={3}
                        value={note}
                        onChange={(e) => onSaveNote(entry.id, e.target.value)}
                        placeholder="دوّن أثر هذا الاسم في قلبك ودعائك..."
                        className="mt-2.5 w-full rounded-2xl border border-black/10 bg-white/85 p-3.5 text-sm leading-relaxed text-[#181420] placeholder-[#766F85] focus:border-[#76DDFF] focus:outline-none dark:border-white/15 dark:bg-white/[0.08] dark:text-[#F8F7FC] dark:placeholder-[#A69EC0]"
                      />
                    </section>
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
