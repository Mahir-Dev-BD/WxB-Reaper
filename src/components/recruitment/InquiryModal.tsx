import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type InquiryMode = 'recruitment' | 'sponsorship' | null;

interface InquiryModalProps {
  mode: InquiryMode;
  onClose: () => void;
}

export function InquiryModal({ mode, onClose }: InquiryModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [detail, setDetail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setError(null);
    setSubmitted(false);
    setName('');
    setEmail('');
    setDetail(mode === 'sponsorship' ? 'Title Partnership' : 'IGL');
    setMessage('');
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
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
  }, [mode, onClose]);

  const isRecruitment = mode === 'recruitment';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(
        isRecruitment
          ? 'Please enter your in-game name or full name.'
          : 'Please enter a contact name or organisation.',
      );
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please include a short message (at least 10 characters).');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {mode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82"
          />

          <m.div
            ref={dialogRef}
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#101015] border border-white/15 p-6 sm:p-8 max-h-[90svh] overflow-y-auto focus:outline-none"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-xs font-mono tracking-[0.1em] text-[#C81E2B]">
                  {isRecruitment ? 'Open Recruitment' : 'Partnerships'}
                </p>
                <h3
                  id="inquiry-modal-title"
                  className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#F2F2F0] leading-none"
                >
                  {isRecruitment ? 'Join WxB Reaper' : 'Sponsorship Enquiry'}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="inline-flex items-center justify-center w-10 h-10 text-[#A8A8B3] hover:text-[#F2F2F0] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 mx-auto flex items-center justify-center bg-[#C81E2B]/15 border border-[#C81E2B]/40 text-[#C81E2B] mb-5">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h4 className="font-display text-2xl font-bold text-[#F2F2F0]">
                  Preview Form Validated
                </h4>
                <p className="mt-3 text-sm text-[#A8A8B3] leading-relaxed max-w-sm mx-auto">
                  No data was transmitted or stored. Live submission handling
                  and email routing will be connected once the backend database
                  is integrated in the next milestone.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 px-6 py-3 bg-[#C81E2B] hover:bg-[#DC2634] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Return to Homepage
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <p className="text-xs text-[#A8A8B3] leading-relaxed bg-[#15151C] border border-white/8 p-3.5">
                  Interface preview only: backend submission storage is not yet
                  active in this first milestone.
                </p>

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#C9C9D2] mb-1.5"
                  >
                    {isRecruitment ? 'IGN / Full Name' : 'Organisation & Contact Name'}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      isRecruitment ? 'e.g. Your IGN' : 'e.g. Brand Name — Alex'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0E] border border-white/15 focus:border-[#C81E2B] focus:outline-none text-[#F2F2F0] placeholder:text-[#666673]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#C9C9D2] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0E] border border-white/15 focus:border-[#C81E2B] focus:outline-none text-[#F2F2F0] placeholder:text-[#666673]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-detail"
                    className="block text-xs font-medium text-[#C9C9D2] mb-1.5"
                  >
                    {isRecruitment ? 'Preferred Role' : 'Partnership Area'}
                  </label>
                  <select
                    id="inquiry-detail"
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0E] border border-white/15 focus:border-[#C81E2B] focus:outline-none text-[#F2F2F0]"
                  >
                    {isRecruitment ? (
                      <>
                        <option value="IGL">In-Game Leader (IGL)</option>
                        <option value="Entry Fragger">Entry Fragger</option>
                        <option value="Support">Support</option>
                        <option value="Scout / Flex">Scout / Flex</option>
                        <option value="Coach / Analyst">Coach / Analyst</option>
                        <option value="Content / Media">Content / Media</option>
                      </>
                    ) : (
                      <>
                        <option value="Title Partnership">Title Partnership</option>
                        <option value="Hardware & Gear">Hardware &amp; Gear</option>
                        <option value="Media & Events">Media &amp; Events</option>
                        <option value="General">General Collaboration</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-medium text-[#C9C9D2] mb-1.5"
                  >
                    {isRecruitment ? 'Competitive Background' : 'Enquiry Summary'}
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isRecruitment
                        ? 'Briefly describe your role, region, and availability.'
                        : 'Share your partnership goals and preferred timeline.'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0E] border border-white/15 focus:border-[#C81E2B] focus:outline-none text-[#F2F2F0] placeholder:text-[#666673] resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#F87171]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-xs font-medium text-[#A8A8B3] hover:text-[#F2F2F0] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold bg-[#C81E2B] hover:bg-[#DC2634] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isRecruitment ? 'Preview Application' : 'Preview Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
