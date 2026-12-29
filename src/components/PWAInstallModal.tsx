import {Download, PlusSquare, Share, Smartphone, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';

interface PWAInstallModalProps {
  isOpen: boolean;
  isIOS: boolean;
  canInstallNatively: boolean;
  onClose: () => void;
  onTriggerNativeInstall: () => Promise<boolean>;
}

export function PWAInstallModal({
  isOpen,
  isIOS,
  canInstallNatively,
  onClose,
  onTriggerNativeInstall,
}: PWAInstallModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-4"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-md dark:bg-black/80"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 20}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 16}}
            transition={{type: 'spring', stiffness: 360, damping: 32}}
            className="ios-sheet-surface relative z-10 w-full max-w-md rounded-[30px] p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[14px] bg-white shadow-xs ring-1 ring-black/8 dark:ring-white/20">
                  <img
                    src="/pwa-192x192.png"
                    alt="أيقونة التطبيق"
                    className="h-full w-full scale-[1.22] object-cover object-center"
                  />
                </div>
                <div>
                  <h2
                    id="pwa-install-title"
                    className="font-display text-lg font-bold text-[#111116] sm:text-xl dark:text-[#F5F5F7]"
                  >
                    تثبيت التطبيق للعمل بدون نت
                  </h2>
                  <p className="mt-0.5 text-xs text-[#71717A] dark:text-[#9898A2]">
                    تصفّح جميع الأسماء والشرح في أي وقت
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="ios-control-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#484852] dark:text-[#C7C7CF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {canInstallNatively ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#484852] dark:text-[#C7C7CF]">
                  أضف لوحة أسماء الله الحسنى إلى جهازك لتعمل كتطبيق مستقل بدون
                  اتصال بالإنترنت مع حفظ تقدّم القراءة وتأمّلاتك محليًا.
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const accepted = await onTriggerNativeInstall();
                    if (accepted) onClose();
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#007AFF] px-5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,122,255,0.6)] transition hover:brightness-105 active:scale-[0.98] dark:bg-[#0A84FF]"
                >
                  <Download className="h-4 w-4" />
                  <span>تثبيت الآن</span>
                </button>
              </div>
            ) : isIOS ? (
              <ol className="mt-5 space-y-2.5 text-sm text-[#111116] dark:text-[#F5F5F7]">
                <li className="flex items-center gap-3 rounded-[18px] bg-[#E6F6FF] p-3.5 font-medium dark:bg-[#0D2130]">
                  <Share className="h-5 w-5 shrink-0 text-[#007AFF] dark:text-[#69C9FF]" />
                  <span>
                    ١. اضغط على زر <strong>المشاركة (Share)</strong> في شريط
                    متصفح Safari.
                  </span>
                </li>
                <li className="flex items-center gap-3 rounded-[18px] bg-[#FFF0EA] p-3.5 font-medium dark:bg-[#2A1713]">
                  <PlusSquare className="h-5 w-5 shrink-0 text-[#C2410C] dark:text-[#FFA88C]" />
                  <span>
                    ٢. اختر <strong>إضافة إلى الشاشة الرئيسية</strong>{' '}
                    (Add to Home Screen).
                  </span>
                </li>
                <li className="flex items-center gap-3 rounded-[18px] bg-[#EDFBEC] p-3.5 font-medium dark:bg-[#11240C]">
                  <Smartphone className="h-5 w-5 shrink-0 text-[#15803D] dark:text-[#92E66B]" />
                  <span>٣. اضغط «إضافة» ليعمل التطبيق بدون إنترنت.</span>
                </li>
              </ol>
            ) : (
              <p className="mt-5 rounded-[20px] bg-[#F5F5F7] p-4 text-sm leading-relaxed text-[#484852] dark:bg-[#16161A] dark:text-[#C7C7CF]">
                تم تخزين جميع النصوص والخطوط محليًا في متصفحك. يمكنك تثبيت
                التطبيق مباشرة من قائمة المتصفح «تثبيت التطبيق» أو «إضافة إلى
                الشاشة الرئيسية».
              </p>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
