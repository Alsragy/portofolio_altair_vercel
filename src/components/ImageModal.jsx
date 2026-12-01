import { useEffect, useRef } from 'react';

export function ImageModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#030712]/80 backdrop-blur-xs"
      />

      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0a1324] shadow-2xl overscroll-contain">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-3.5">
          <div className="min-w-0">
            <h2
              id="modal-project-title"
              className="truncate font-display text-base font-semibold text-slate-100"
            >
              {project.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau gambar"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 text-sm font-medium text-slate-300 transition-[background-color,color] duration-200 hover:bg-white/[0.1] hover:text-white"
          >
            Tutup
          </button>
        </div>

        <div className="overflow-auto bg-[#060b16] p-3 sm:p-5">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            className="mx-auto max-h-[72dvh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
