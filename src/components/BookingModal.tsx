import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { X, ArrowRight, Loader2 } from 'lucide-react';
import { SubscriptionPlan } from '../types';
import { SUBSCRIPTION_PLANS } from '../data/packages';
import { submitToWeb3Forms } from '../services/formService';

interface BookingModalProps {
  selectedPackage: SubscriptionPlan | null;
  onClose: () => void;
  onSuccess: (summary: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  selectedPackage,
  onClose,
  onSuccess,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [currentPlanId, setCurrentPlanId] = useState<string>(
    selectedPackage ? selectedPackage.id : 'growth'
  );

  useEffect(() => {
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
  }, [onClose]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [targetLaunch, setTargetLaunch] = useState('Within 30 Days');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const currentPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === currentPlanId) || SUBSCRIPTION_PLANS[1];

  const isCustom = currentPlan.id === 'custom';
  const planDisplayPrice = currentPlan.period
    ? `${currentPlan.priceLabel}${currentPlan.period}`
    : currentPlan.priceLabel;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !businessName) return;

    if (honeypot) {
      setIsSubmitting(false);
      onSuccess(
        `Enquiry received for the ${currentPlan.name} plan. We will follow up at ${email} with next steps.`
      );
      onClose();
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    const result = await submitToWeb3Forms({
      formType: 'Plan Enquiry',
      subject: `Plan Enquiry: ${currentPlan.name} — ${businessName}`,
      name,
      email,
      data: {
        'Selected Plan': `${currentPlan.name} (${planDisplayPrice})`,
        'Billing Terms': isCustom
          ? 'Custom quote based on project scope'
          : '3-month minimum · 50% to start, 50% before launch (first month)',
        'Business Entity / Legal Trade': businessName,
        'Target Launch Horizon': targetLaunch,
        'Project Specifics or Key Challenges': notes || 'None provided',
      },
    });

    setIsSubmitting(false);

    if (!result.success) {
      setErrorMessage(result.message || 'Unable to submit enquiry. Please try again.');
      return;
    }

    onSuccess(
      `Enquiry received for the ${currentPlan.name} plan. We will follow up at ${email} with next steps.`
    );
    onClose();
  };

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
        aria-labelledby="booking-modal-title"
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm shadow-2xl overflow-hidden my-8 focus:outline-none"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#F5EDE2] border-b border-[#D9D0C3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-widest uppercase font-bold text-[#9E5249]">
              Plan Enquiry
            </span>
            <span className="text-[#6B655E]">•</span>
            <h2 id="booking-modal-title" className="text-xs font-semibold text-[#141210]">
              Start Your Website Subscription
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

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 max-h-[75vh] overflow-y-auto space-y-6">
          {/* Honeypot field for bot spam prevention */}
          <input
            type="text"
            name="website_hp"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            className="absolute -left-[9999px] -top-[9999px] opacity-0 pointer-events-none"
          />
          {errorMessage && (
            <div
              role="alert"
              className="p-3.5 bg-[#F5EDE2] border border-[#9E5249] rounded-sm text-xs text-[#9E5249] font-medium"
            >
              {errorMessage}
            </div>
          )}

          {/* Plan Selector Pills */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#141210] mb-2">
              Select Subscription Plan
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SUBSCRIPTION_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setCurrentPlanId(plan.id)}
                  className={`p-3 text-left border rounded-xs transition-all cursor-pointer ${
                    currentPlanId === plan.id
                      ? 'border-[#9E5249] bg-[#FAF6F0] shadow-xs ring-1 ring-[#9E5249]'
                      : 'border-[#D9D0C3] bg-[#F5EDE2] hover:border-gray-400'
                  }`}
                >
                  <span className="text-xs font-bold block text-[#141210]">{plan.name}</span>
                  <span className="text-[11px] text-[#9E5249] font-serif block mt-0.5">
                    {plan.priceLabel}
                    {plan.period}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact Fields */}
          <div className="space-y-4 pt-2 border-t border-[#D9D0C3]">
            <h3 className="text-xs uppercase tracking-widest font-bold text-[#141210]">
              Business &amp; Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#141210] mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. David Vance"
                  className="w-full px-3.5 py-2 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm text-sm text-[#141210] focus:outline-none focus:border-[#141210]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#141210] mb-1"
                >
                  Email Address *
                </label>
                <input
                  id="booking-email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="david@vanceexterior.com"
                  className="w-full px-3.5 py-2 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm text-sm text-[#141210] focus:outline-none focus:border-[#141210]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-business"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#141210] mb-1"
                >
                  Business Name *
                </label>
                <input
                  id="booking-business"
                  name="organization"
                  autoComplete="organization"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Vance Exterior Systems LLC"
                  className="w-full px-3.5 py-2 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm text-sm text-[#141210] focus:outline-none focus:border-[#141210]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-launch"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#141210] mb-1"
                >
                  Target Launch Horizon
                </label>
                <select
                  id="booking-launch"
                  name="targetLaunch"
                  value={targetLaunch}
                  onChange={(e) => setTargetLaunch(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm text-sm text-[#141210] focus:outline-none focus:border-[#141210]"
                >
                  <option value="Urgent (14 Days)">Urgent (14 Days)</option>
                  <option value="Within 30 Days">Within 30 Days</option>
                  <option value="Next Quarter">Next Quarter</option>
                  <option value="Exploratory">Exploratory / Budget Phase</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-[11px] uppercase tracking-wider font-semibold text-[#141210] mb-1"
              >
                Project Specifics or Service Area
              </label>
              <textarea
                id="booking-notes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your current website URL, services offered, cities or counties you cover, or custom scope needs..."
                className="w-full px-3.5 py-2 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm text-sm text-[#141210] focus:outline-none focus:border-[#141210]"
              />
            </div>
          </div>

          {/* Plan Summary & Submit */}
          <div className="p-4 bg-[#F5EDE2] border border-[#D9D0C3] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#59544E] block">
                Selected Plan — {currentPlan.name}
              </span>
              <span className="font-serif text-2xl font-bold text-[#141210]">
                {planDisplayPrice}
              </span>
              <span className="block text-[11px] text-[#59544E] mt-0.5">
                {isCustom
                  ? 'Scoped around your locations, integrations, and page count.'
                  : '3-month minimum · 50% to start, 50% before launch (first month)'}
              </span>
            </div>
            <div className="sm:text-right text-[11px] text-[#59544E]">
              <span className="block font-medium text-[#141210]">No payment is taken here.</span>
              <span className="block text-[10px] text-[#9E5249] mt-0.5">
                We review your scope and reply by email.
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-editorial w-full py-3.5 bg-[#141210] text-white text-[12px] font-semibold uppercase tracking-[0.2em] rounded-sm hover:bg-[#34302D] cursor-pointer flex items-center justify-center gap-2 shadow-xs disabled:opacity-60 group"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>Send {currentPlan.name} Enquiry</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </>
            )}
          </button>
          <p className="text-[11px] text-[#59544E] font-light text-center">
            By submitting, you agree to our{' '}
            <Link
              to="/privacy"
              onClick={onClose}
              className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </motion.div>
    </motion.div>
  );
};
