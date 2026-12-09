/**
 * Marketing cookies and the Meta Pixel.
 *
 * The pixel loads only after the visitor chooses "Accept marketing", and only on
 * yourstayinn.com or www.yourstayinn.com.
 *
 * Testing override (off by default): open a page with ?pixel-test=1.
 * That browser tab remembers it (sessionStorage key ysi-pixel-test) so a later
 * thank-you page in the same tab can be checked. Preview hosts, branch deploys,
 * yourstayinn-preview.netlify.app and localhost send nothing unless this
 * override is set and marketing cookies are accepted. The override talks to the
 * live Pixel 1172165831884069.
 */
export const PIXEL_ID = '1172165831884069';
export const CHOICE_KEY = 'ysi-cookie-choice';
export const LEAD_KEY = 'ysi-forecast-lead';
export const TEST_KEY = 'ysi-pixel-test';
export const TEST_PARAM = 'pixel-test';

export type CookieChoice = 'accepted' | 'rejected';

const PIXEL_SRC = 'https://connect.facebook.net/en_US/fbevents.js';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: Fbq;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __ysiPageViewSent?: boolean;
  }
}

export function isProductionHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  return host === 'yourstayinn.com' || host === 'www.yourstayinn.com';
}

export function searchAllowsPixelTest(search: string): boolean {
  const query = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(query).get(TEST_PARAM) === '1';
}

export function hostAllowsPixel(hostname: string, search: string, storedTest: string | null): boolean {
  if (isProductionHost(hostname)) return true;
  return storedTest === '1' || searchAllowsPixelTest(search);
}

export function marketingAllowed(choice: string | null, hostname: string, search: string, storedTest: string | null): boolean {
  return choice === 'accepted' && hostAllowsPixel(hostname, search, storedTest);
}

function readStorage(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage: Storage, key: string, value: string): boolean {
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeStorage(storage: Storage, key: string): void {
  try {
    storage.removeItem(key);
  } catch {
    /* ignore */
  }
}

let leadQueued = false;

function currentChoice(): string | null {
  return readStorage(localStorage, CHOICE_KEY);
}

function rememberTestFlag(): void {
  if (searchAllowsPixelTest(window.location.search)) {
    writeStorage(sessionStorage, TEST_KEY, '1');
  }
}

function pixelPermitted(): boolean {
  rememberTestFlag();
  return marketingAllowed(
    currentChoice(),
    window.location.hostname,
    window.location.search,
    readStorage(sessionStorage, TEST_KEY),
  );
}

function stripQueryFromAddress(): void {
  if (!window.location.search) return;
  const next = window.location.pathname + window.location.hash;
  window.history.replaceState(null, '', next);
}

function installStub(): void {
  if (window.fbq) return;
  const queue: unknown[] = [];
  const fbq = function (this: Fbq, ...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else queue.push(args);
  } as Fbq;
  fbq.queue = queue;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.push = fbq;
  if (!window._fbq) window._fbq = fbq;
  window.fbq = fbq;
  const script = document.createElement('script');
  script.async = true;
  script.src = PIXEL_SRC;
  const first = document.getElementsByTagName('script')[0];
  first?.parentNode?.insertBefore(script, first);
}

function sendLead(): void {
  if (!leadQueued || !pixelPermitted() || !window.fbq) return;
  leadQueued = false;
  window.fbq('track', 'Lead');
}

/** Call on every page. Sends PageView only when marketing consent and host rules allow it. */
export function bootPixel(): void {
  rememberTestFlag();
  if (readStorage(sessionStorage, LEAD_KEY) === '1') {
    removeStorage(sessionStorage, LEAD_KEY);
    leadQueued = true;
  }
  if (!pixelPermitted()) return;
  stripQueryFromAddress();
  installStub();
  if (!window.__ysiPageViewSent && window.fbq) {
    window.fbq('set', 'autoConfig', false, PIXEL_ID);
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
    window.__ysiPageViewSent = true;
  }
  sendLead();
}

export function saveChoice(choice: CookieChoice): boolean {
  return writeStorage(localStorage, CHOICE_KEY, choice);
}

export function acceptMarketing(): boolean {
  if (!saveChoice('accepted')) return false;
  bootPixel();
  return true;
}

export function rejectMarketing(): void {
  saveChoice('rejected');
  leadQueued = false;
  removeStorage(sessionStorage, LEAD_KEY);
  if (window.fbq) window.fbq('consent', 'revoke');
}

/** Set only after Netlify has accepted the revenue-forecast POST. */
export function markForecastLead(): void {
  writeStorage(sessionStorage, LEAD_KEY, '1');
}
