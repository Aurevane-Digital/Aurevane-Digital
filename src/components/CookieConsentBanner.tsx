import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getStoredConsent,
  loadGtmScript,
  OPEN_COOKIE_BANNER_EVENT,
  saveConsent,
} from '../lib/consent';

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored === 'accepted') {
      loadGtmScript();
      setVisible(false);
    } else if (stored === null) {
      setVisible(true);
    }

    const handleReopen = () => {
      setVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_BANNER_EVENT, handleReopen);
    return () => {
      window.removeEventListener(OPEN_COOKIE_BANNER_EVENT, handleReopen);
    };
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    saveConsent('accepted');
    loadGtmScript();
    setVisible(false);
  };

  const handleDecline = () => {
    saveConsent('declined');
    setVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-[#FAF6F0] border border-[#D9D0C3] rounded-sm shadow-2xl p-5 text-[#1A1715]"
    >
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E5249] font-bold mb-1.5">
        Cookie &amp; Analytics Notice
      </p>
      <p className="text-xs text-[#59544E] font-light leading-relaxed mb-4">
        We only load analytics cookies (Google Tag Manager) if you accept. Read our{' '}
        <Link
          to="/privacy"
          className="font-medium text-[#141210] underline underline-offset-4 hover:text-[#9E5249] transition-colors"
        >
          Privacy Policy
        </Link>{' '}
        for details.
      </p>
      <div className="flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={handleDecline}
          className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#59544E] bg-[#F5EDE2] border border-[#D9D0C3] rounded-sm hover:text-[#141210] hover:border-[#141210] transition-colors cursor-pointer"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white bg-[#141210] rounded-sm hover:bg-[#34302D] transition-colors cursor-pointer"
        >
          Accept
        </button>
      </div>
    </aside>
  );
};
