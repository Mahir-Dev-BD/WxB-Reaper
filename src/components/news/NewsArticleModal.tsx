import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { NewsArticle } from '../../types/database';

interface NewsArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function NewsArticleModal({ article, onClose }: NewsArticleModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setImgError(false);
  }, [article?.id]);

  useEffect(() => {
    if (!article) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82"
          />

          <m.article
            ref={dialogRef}
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#101015] border border-white/15 max-h-[90svh] overflow-y-auto focus:outline-none"
          >
            <div className="relative aspect-[16/9] w-full bg-[#0C0C10] overflow-hidden border-b border-white/10">
              {!imgError ? (
                <img
                  src={article.thumbnailUrl}
                  srcSet={article.thumbnailSrcSet}
                  sizes="(max-width: 768px) 100vw, 672px"
                  width={1200}
                  height={896}
                  alt={article.thumbnailAlt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#14141B] text-[#7F7F8C] text-xs font-mono">
                  {article.category} · Preview Media
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 bg-[#070709]/85 hover:bg-[#C81E2B] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A8A8B3]">
                <span className="text-[#C81E2B]">{article.category}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{article.publishedAt}</span>
                {article.isDemoContent && (
                  <>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="text-[#7F7F8C]">Demo Content</span>
                  </>
                )}
              </div>

              <h3
                id="news-modal-title"
                className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#F2F2F0] leading-[1.02] text-balance"
              >
                {article.title}
              </h3>

              <div className="mt-6 space-y-4 text-sm sm:text-base text-[#C9C9D2] leading-relaxed">
                {article.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#7F7F8C] font-mono">
                  {article.authorLabel}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#1B1B24] hover:bg-[#262632] text-[#F2F2F0] border border-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Close Article
                </button>
              </div>
            </div>
          </m.article>
        </div>
      )}
    </AnimatePresence>
  );
}
