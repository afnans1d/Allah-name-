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
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-md dark:bg-black/70"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 12}}
            transition={{type: 'spring', stiffness: 320, damping: 28}}
            className="ios-glass-strong relative z-10 w-full max-w-md rounded-[30px] p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-black/8 shadow-xs dark:ring-white/20">
                  <img
                    src="/assets/aistudio/Dreamy_Watercolor_Planet_Galaxy_4fb16ad4.png"
                    alt="أيقونة التطبيق"
                    className="h-full w-full scale-[1.22] object-cover object-center"
                  />
                </div>
                <div>
                  <h2
                    id="pwa-install-title"
                    className="font-display text-xl font-bold text-[#181420] dark:text-[#F8F7FC]"
                  >
                    تثبيت التطبيق للعمل بدون نت
                  </h2>
                  <p className="mt-0.5 text-xs text-[#766F85] dark:text-[#938CA6]">
                    تصفّح جميع الأسماء والشرح في أي وقت
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.05] text-[#4D4759] hover:bg-black/10 dark:bg-white/10 dark:text-[#C8C3D6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {canInstallNatively ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#4D4759] dark:text-[#C8C3D6]">
                  أضف لوحة أسماء الله الحسنى إلى جهازك لتعمل كتطبيق مستقل بدون
                  اتصال بالإنترنت مع حفظ تقدّم القراءة وتأمّلاتك محليًا.
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const accepted = await onTriggerNativeInstall();
                    if (accepted) onClose();
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#181420] px-5 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-[#76DDFF] dark:text-[#003E56]"
                >
                  <Download className="h-4 w-4" />
                  <span>تثبيت الآن</span>
                </button>
              </div>
            ) : isIOS ? (
              <ol className="mt-5 space-y-3 text-sm text-[#363142] dark:text-[#D9D5E6]">
                <li className="flex items-center gap-3 rounded-2xl bg-black/[0.04] p-3.5 dark:bg-white/[0.06]">
                  <Share className="h-5 w-5 shrink-0 text-[#003E56] dark:text-[#76DDFF]" />
                  <span>
                    ١. اضغط على زر <strong>المشاركة (Share)</strong> في شريط
                    متصفح Safari.
                  </span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl bg-black/[0.04] p-3.5 dark:bg-white/[0.06]">
                  <PlusSquare className="h-5 w-5 shrink-0 text-[#6A2312] dark:text-[#FFB4A0]" />
                  <span>
                    ٢. اختر <strong>إضافة إلى الشاشة الرئيسية</strong>{' '}
                    (Add to Home Screen).
                  </span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl bg-black/[0.04] p-3.5 dark:bg-white/[0.06]">
                  <Smartphone className="h-5 w-5 shrink-0 text-[#263600] dark:text-[#BCDF45]" />
                  <span>٣. اضغط «إضافة» ليعمل التطبيق بدون إنترنت.</span>
                </li>
              </ol>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-[#4D4759] dark:text-[#C8C3D6]">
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
