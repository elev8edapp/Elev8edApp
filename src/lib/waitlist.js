import { WAITLIST, isWaitlistConfigured } from '../config';

const STORAGE_KEY = 'elev8ed:waitlist';
const REQUEST_TIMEOUT_MS = 10000;

/**
 * Pragmatic email check: something@something.tld with no spaces. Deliberately
 * looser than RFC 5322 — the goal is to catch typos, not to reject real
 * addresses. The Google Sheet is the source of truth either way.
 */
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
}

/** Best-guess platform from the user agent, so we can preselect it. */
export function detectDevice() {
  if (typeof navigator === 'undefined') return null;

  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'Android';
  if (/iPad|iPhone|iPod/.test(ua)) return 'iOS';

  // iPadOS 13+ reports itself as a Mac; touch points give it away.
  if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return 'iOS';

  return null;
}

/** localStorage can throw in private-browsing modes, so every access is guarded. */
export function readStoredSignup() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function storeSignup(signup) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...signup, at: Date.now() }));
  } catch {
    /* Not being able to remember the visitor is not worth failing a signup over. */
  }
}

/**
 * Google Forms sends no CORS headers, so the response is opaque and we cannot
 * read a status code. A resolved promise therefore means "the request left the
 * browser", not "Google accepted it" — which is why the field IDs in config.js
 * have to be right. Only a genuine network failure rejects.
 */
async function postViaFetch(url, params) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(params).toString(),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fallback for when fetch is blocked (privacy extensions frequently intercept
 * requests to docs.google.com). A plain form POST into a hidden iframe is not
 * subject to fetch's rules and still reaches Google.
 */
function postViaHiddenIframe(url, params) {
  return new Promise((resolve) => {
    const frameName = `elev8ed-waitlist-${Date.now()}`;

    const iframe = document.createElement('iframe');
    iframe.name = frameName;
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.display = 'none';

    const form = document.createElement('form');
    form.action = url;
    form.method = 'POST';
    form.target = frameName;
    form.style.display = 'none';

    Object.entries(params).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(iframe);
    document.body.appendChild(form);

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      iframe.remove();
      form.remove();
      resolve();
    };

    // The response is cross-origin and unreadable; the load event (or the
    // timeout) only tells us the POST completed.
    iframe.addEventListener('load', finish);
    setTimeout(finish, REQUEST_TIMEOUT_MS);

    form.submit();
  });
}

/** Sends one signup to the configured Google Form. */
export async function submitWaitlist({ email, device }) {
  const params = {
    [WAITLIST.entries.email]: email.trim(),
    [WAITLIST.entries.device]: device
  };

  if (!isWaitlistConfigured) {
    // Loud in development, silent in production — see config.js for setup.
    console.warn(
      '[Elev8ed] Waitlist is not configured yet, so this signup was NOT saved.\n' +
        'Add your Google Form ID and entry IDs in src/config.js.\n' +
        'Signup that would have been sent:',
      { email: email.trim(), device }
    );
    return;
  }

  const url = `https://docs.google.com/forms/d/e/${WAITLIST.formId}/formResponse`;

  try {
    await postViaFetch(url, params);
  } catch {
    await postViaHiddenIframe(url, params);
  }
}
