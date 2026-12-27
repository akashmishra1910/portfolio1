import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';

type CertificateModalProps = {
  src: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
};

/** Full-screen lightbox portaled to document.body so parent transforms never offset it. */
export default function CertificateModal({ src, title, subtitle, onClose }: CertificateModalProps) {
  useScrollLock(true);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[150] flex flex-col bg-black/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between gap-4 pt-[env(safe-area-inset-top)]" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="truncate font-sans text-sm font-semibold text-bone sm:text-base">{title}</p>
          {subtitle && <p className="truncate text-xs text-mist">{subtitle}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a href={src} target="_blank" rel="noreferrer" className="rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-bone hover:bg-white/10">
            Open full ↗
          </a>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            data-cursor="close"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
          >
            ✕
          </button>
        </div>
      </div>

      <motion.div
        className="gutter flex flex-1 items-center justify-center overflow-auto pb-8 pt-2"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <img
          src={src}
          alt={title}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[82vh] w-auto rounded-xl bg-white/5 object-contain shadow-2xl ring-1 ring-white/15"
        />
      </motion.div>
    </motion.div>,
    document.body,
  );
}
