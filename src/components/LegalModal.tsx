import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Shield, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!type) return;
    const previousActiveElement = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [type, onClose]);

  if (!type) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#141210]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm shadow-2xl overflow-hidden my-8 focus:outline-none"
      >
        <div className="px-6 py-4 bg-[#F5EDE2] border-b border-[#D9D0C3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {type === 'privacy' ? (
              <Shield className="w-4 h-4 text-[#9E5249]" />
            ) : (
              <FileText className="w-4 h-4 text-[#7F6029]" />
            )}
            <h2 id="legal-modal-title" className="text-xs uppercase tracking-widest font-bold text-[#141210]">
              {type === 'privacy' ? 'Privacy & Data Governance' : 'Terms of Engagement'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 text-[#59544E] hover:text-[#141210] hover:bg-[#ECE2D3] rounded-xs transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto space-y-4 text-xs text-[#59544E] leading-relaxed">
          {type === 'privacy' ? (
            <>
              <h3 className="font-serif text-lg text-[#141210]">Client Data Confidentiality</h3>
              <p>
                Aurevane Digital Studio handles all client trade specifications, revenue metrics, and proprietary bid data under strict non-disclosure terms. We do not sell, rent, or distribute any operational metrics to third-party ad networks.
              </p>
              <h3 className="font-serif text-lg text-[#141210] pt-2">Website Audits</h3>
              <p>
                Data entered into the Complimentary 15-Point Audit tool is processed solely to perform technical analysis and generate diagnostic reports. Findings are never shared publicly without express written consent.
              </p>
              <h3 className="font-serif text-lg text-[#141210] pt-2">Analytics &amp; Cookies</h3>
              <p>
                Google Tag Manager and Google Analytics load by default to measure site usage and use cookies or similar identifiers. You can turn analytics off on our Privacy Policy page, and we honour Global Privacy Control signals.
              </p>
            </>
          ) : (
            <>
              <h3 className="font-serif text-lg text-[#141210]">Subscription &amp; Billing Terms</h3>
              <p>
                Aurevane Digital offers Essential ($297/month), Growth ($497/month), and Custom managed website subscriptions. Essential and Growth carry a 3-month minimum commitment, with your first month split 50% to start and 50% before launch, followed by monthly billing until cancelled with 7 days&apos; email notice to aurevanedigital@gmail.com.
              </p>
              <h3 className="font-serif text-lg text-[#141210] pt-2">Client Rights &amp; Managed Scope</h3>
              <p>
                You retain full rights to your domain, business content, photos, and customer leads. Website code, templates, and proprietary components remain managed by Aurevane Digital while your subscription is active.
              </p>
              <h3 className="font-serif text-lg text-[#141210] pt-2">Performance Standards</h3>
              <p>
                Every platform is engineered for clean load speeds, mobile responsiveness, and structured lead conversion without making guarantees on rankings or lead volume.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3 bg-[#F5EDE2] border-t border-[#D9D0C3] text-right">
          <button
            onClick={onClose}
            className="btn-editorial px-5 py-2 bg-[#141210] text-white text-[11px] font-semibold uppercase tracking-widest rounded-sm hover:bg-[#34302D] cursor-pointer"
          >
            Acknowledge
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
