import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WELCOME_POPUP_CONTENT } from '../data/clubData';

interface WelcomePopupProps {
  onDismiss: () => void;
}

export function WelcomePopup({ onDismiss }: WelcomePopupProps) {
  const [isClosing, setIsClosing] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const enterButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const isClosingRef = useRef(false);
  const previousOverflowRef = useRef<string>('');
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  const handleClose = useCallback(() => {
    if (isClosingRef.current) {
      return;
    }
    isClosingRef.current = true;
    setIsClosing(true);
    // Restore scrolling immediately on click so the page responds right away
    document.body.style.overflow = previousOverflowRef.current;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onDismissRef.current();
      return;
    }

    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onDismissRef.current();
    }, 180);
  }, []);

  useEffect(() => {
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    enterButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflowRef.current;
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [handleClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
      aria-describedby="welcome-popup-description"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/82 backdrop-blur-md transition-opacity duration-200 ease-out ${
        isClosing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className={`relative w-full max-w-[400px] border border-white/15 bg-[#121215] px-7 py-8 sm:px-9 sm:py-9 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-[opacity,transform] duration-200 ease-out ${
          isClosing ? 'opacity-0 scale-[0.97]' : 'opacity-100 scale-100'
        }`}
      >
        {/* Subtle top bronze hairline accent */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent"
        />

        {/* Stylized Cartoon Portrait of Krishna */}
        <div className="mx-auto h-36 w-36 sm:h-40 sm:w-40 overflow-hidden border border-[#C9A96E]/40 bg-[#18181C]">
          {avatarError ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#18181C] text-[#C9A96E]">
              <span className="font-display text-5xl font-bold leading-none">
                K
              </span>
              <span className="mt-1 text-[11px] tracking-[0.16em] text-[#A1A19A] uppercase">
                Krishna
              </span>
            </div>
          ) : (
            <img
              src={WELCOME_POPUP_CONTENT.avatarImage}
              alt={WELCOME_POPUP_CONTENT.avatarAlt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              onError={() => setAvatarError(true)}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>

        {/* Clean unboxed metadata kicker */}
        <p className="mt-6 text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
          {WELCOME_POPUP_CONTENT.eyebrow}
        </p>

        {/* Greeting headline */}
        <h2
          id="welcome-popup-title"
          className="mt-2.5 font-display text-4xl sm:text-[2.75rem] font-bold leading-[0.95] tracking-[0.01em] text-[#F5F5F0] uppercase"
        >
          {WELCOME_POPUP_CONTENT.headline}
        </h2>

        {/* Concise welcome copy */}
        <p
          id="welcome-popup-description"
          className="mt-3.5 text-sm leading-relaxed text-[#A1A19A]"
        >
          {WELCOME_POPUP_CONTENT.message}
        </p>

        {/* Single primary text button to open the site */}
        <div className="mt-7">
          <button
            ref={enterButtonRef}
            type="button"
            onClick={handleClose}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 bg-[#F5F5F0] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#09090B] uppercase whitespace-nowrap transition-colors duration-150 hover:bg-[#C9A96E] cursor-pointer"
          >
            <span>{WELCOME_POPUP_CONTENT.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
