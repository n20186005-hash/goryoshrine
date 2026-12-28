import { consentText } from '../data/analytics-consent';

const settings = document.querySelector<HTMLElement>('[data-analytics-id]');
const controls = settings?.querySelector<HTMLElement>('[data-analytics-controls]');
const statusMessage = settings?.querySelector<HTMLElement>('[data-analytics-status]');
const id = settings?.dataset.analyticsId;
const productionOrigins = ['https://goryoshrine.com', 'https://www.goryoshrine.com'];

const lang = document.documentElement.lang;
const text = lang === 'en' ? consentText.en : lang === 'zh' ? consentText.zh : consentText.ja;

if (id && controls && statusMessage) {
  if (productionOrigins.includes(location.origin)) {
    setUpConsent(id, controls, statusMessage);
  } else {
    statusMessage.textContent = text.preview;
  }
}

function setUpConsent(id: string, controls: HTMLElement, status: HTMLElement) {
  const choiceKey = 'goryoshrine-analytics-consent-v2';
  const grantPrefix = 'granted:';
  const savedGrant = /^granted:[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const vetoKey = 'goryoshrine-analytics-session-veto';
  const disableKey = `ga-disable-${id}`;
  const browser = window as Window & { dataLayer?: unknown[] };
  const denied = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  const granted = { ...denied, analytics_storage: 'granted' };
  let sdkRequested = false;
  let active = false;
  let memoryVeto = false;
  let channel: BroadcastChannel | undefined;

  Reflect.set(window, disableKey, true);

  function gtag(..._args: unknown[]) {
    (browser.dataLayer ??= []).push(arguments);
  }

  function startAnalytics() {
    if (active) return;
    active = true;
    Reflect.set(window, disableKey, false);
    status.textContent = text.on;

    if (sdkRequested) {
      gtag('consent', 'update', granted);
      return;
    }
    sdkRequested = true;
    gtag('consent', 'default', denied);
    gtag('consent', 'update', granted);
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.append(script);
  }

  function stopAnalytics(message: string = text.off) {
    Reflect.set(window, disableKey, true);
    if (active) gtag('consent', 'update', denied);
    active = false;
    status.textContent = message;
    clearAnalyticsCookies();
  }

  function rememberVeto() {
    memoryVeto = true;
    try {
      sessionStorage.setItem(vetoKey, 'denied');
      return sessionStorage.getItem(vetoKey) === 'denied';
    } catch {
      return false;
    }
  }

  function syncConsent() {
    if (memoryVeto) return;
    try {
      if (sessionStorage.getItem(vetoKey) === 'denied') {
        stopAnalytics(text.tabOff);
      } else if (savedGrant.test(localStorage.getItem(choiceKey) ?? '')) {
        startAnalytics();
      } else {
        stopAnalytics();
      }
    } catch {
      stopAnalytics(text.readFailure);
    }
  }

  function allow() {
    try {
      sessionStorage.removeItem(vetoKey);
      if (sessionStorage.getItem(vetoKey) !== null) throw new Error('Could not clear the session veto');
      const grant = grantPrefix + crypto.randomUUID();
      localStorage.setItem(choiceKey, grant);
      if (localStorage.getItem(choiceKey) !== grant) throw new Error('Could not verify the saved grant');
      memoryVeto = false;
      startAnalytics();
    } catch {
      const saved = rememberVeto();
      stopAnalytics(saved
        ? text.allowSessionFailure
        : text.allowMemoryFailure);
    }
  }

  function refuse() {
    stopAnalytics();
    const sessionSaved = rememberVeto();
    let permanentSaved = false;
    try {
      localStorage.setItem(choiceKey, 'denied');
      permanentSaved = localStorage.getItem(choiceKey) === 'denied';
    } catch {
      // If writing is blocked, try removing the previous grant.
    }
    if (!permanentSaved) {
      try {
        localStorage.removeItem(choiceKey);
        permanentSaved = localStorage.getItem(choiceKey) === null;
      } catch {
        // The session or memory veto remains in effect.
      }
    }
    if (permanentSaved) return;

    channel?.postMessage('denied');
    status.textContent = sessionSaved
      ? text.denySessionFailure
      : text.denyMemoryFailure;
  }

  try {
    channel = new BroadcastChannel(vetoKey);
    channel.addEventListener('message', event => {
      if (event.data !== 'denied') return;
      const saved = rememberVeto();
      stopAnalytics(saved
        ? text.otherTabOff
        : text.otherTabMemoryFailure);
    });
  } catch {
    // The storage event and pageshow still synchronize saved settings.
  }

  window.addEventListener('storage', event => {
    if (event.key !== choiceKey && event.key !== null) return;
    if (savedGrant.test(event.newValue ?? '')) {
      syncConsent();
    } else {
      stopAnalytics();
    }
  });
  window.addEventListener('pageshow', syncConsent);

  controls.querySelector('[data-analytics-choice="granted"]')?.addEventListener('click', allow);
  controls.querySelector('[data-analytics-choice="denied"]')?.addEventListener('click', refuse);
  syncConsent();
  controls.hidden = false;
}

function clearAnalyticsCookies() {
  try {
    const names = document.cookie.split(';').map(cookie => cookie.trim().split('=', 1)[0])
      .filter(name => /^_(?:ga(?:_|$)|gid$|gat(?:_|$)|gac_)/.test(name));
    const domains = new Set(['', `; Domain=${location.hostname}`, '; Domain=goryoshrine.com']);
    const paths = new Set(['/']);
    for (const { index } of location.pathname.matchAll(/\//g)) {
      if (!index) continue;
      paths.add(location.pathname.slice(0, index));
      paths.add(location.pathname.slice(0, index + 1));
    }
    paths.add(location.pathname);
    for (const name of names) {
      for (const domain of domains) {
        for (const path of paths) {
          document.cookie = `${name}=; Max-Age=0; Path=${path}${domain}`;
        }
      }
    }
  } catch {
    // Cookie access may be blocked independently of the consent setting.
  }
}

export {};
