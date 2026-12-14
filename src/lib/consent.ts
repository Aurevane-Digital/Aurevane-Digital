export type ConsentStatus = 'accepted' | 'declined';

const CONSENT_STORAGE_KEY = 'aurevane_cookie_consent';
const GTM_CONTAINER_ID = 'GTM-K3C2NHXV';
const GTM_SCRIPT_ID = 'aurevane-gtm-script';

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __aurevaneGtmLoaded?: boolean;
  }
}

export function isGlobalPrivacyControlEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  return navigator.globalPrivacyControl === true;
}

export function getStoredConsent(): ConsentStatus | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'accepted' || value === 'declined') {
      return value;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return null;
}

export function saveConsent(status: ConsentStatus): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

export function loadGtmScript(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (isGlobalPrivacyControlEnabled() || getStoredConsent() === 'declined') return;
  if (window.__aurevaneGtmLoaded || document.getElementById(GTM_SCRIPT_ID)) return;

  window.__aurevaneGtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js',
  });

  const script = document.createElement('script');
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
  document.head.appendChild(script);
}
