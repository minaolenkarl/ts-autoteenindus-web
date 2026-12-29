import { getWorkshopStatus, type WorkshopState } from '../lib/hours';

// 1. Mobile navigation drawer
function initMobileDrawer() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    const label = open
      ? toggle.getAttribute('data-label-close')
      : toggle.getAttribute('data-label-open');
    if (label) toggle.setAttribute('aria-label', label);
    drawer.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!expanded);
  });

  drawer.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

// 2. Self-updating Europe/Tallinn open/closed status ticker (handles EET/EEST DST)
function initLiveStatus() {
  type CopyEntry = {
    openBadge: string;
    closedBadge: string;
    detail: Record<WorkshopState, string>;
  };

  const rawCopy = document.body.getAttribute('data-status-copy');
  if (!rawCopy) return;
  const copyMap = JSON.parse(rawCopy) as Record<string, CopyEntry>;

  const refresh = () => {
    const status = getWorkshopStatus(new Date());
    document.querySelectorAll('[data-live-status]').forEach((el) => {
      const lang = el.getAttribute('data-lang') || 'et';
      const variant = el.getAttribute('data-variant') || 'compact';
      const copy = copyMap[lang] || copyMap.et;
      if (!copy) return;
      el.setAttribute('data-open', String(status.isOpen));
      const textEl = el.querySelector('[data-live-status-text]');
      if (textEl) {
        textEl.textContent =
          variant === 'compact'
            ? status.isOpen
              ? `${copy.openBadge} · 09:00-18:00`
              : copy.closedBadge
            : copy.detail[status.state];
      }
    });
  };

  refresh();
  window.setInterval(refresh, 30000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
}

// 3. Strict opt-in Cookie Consent banner + keyboard focus-trapped preferences modal
function initCookieConsent() {
  const CONSENT_KEY = 'tsauto_cookie_consent';
  const CONSENT_VERSION = 1;

  interface ConsentState {
    version: number;
    necessary: true;
    analytics: boolean;
    embeds: boolean;
    updatedAt: string;
  }

  const readConsent = (): ConsentState | null => {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<ConsentState>;
      if (parsed.version !== CONSENT_VERSION) return null;
      return {
        version: CONSENT_VERSION,
        necessary: true,
        analytics: Boolean(parsed.analytics),
        embeds: Boolean(parsed.embeds),
        updatedAt: String(parsed.updatedAt || ''),
      };
    } catch {
      return null;
    }
  };

  const writeConsent = (analytics: boolean, embeds: boolean): ConsentState => {
    const state: ConsentState = {
      version: CONSENT_VERSION,
      necessary: true,
      analytics,
      embeds,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage failures in private browsing.
    }
    window.dispatchEvent(new CustomEvent('tsauto:consent-changed', { detail: state }));
    return state;
  };

  const banner = document.getElementById('cookie-banner');
  const modal = document.getElementById('cookie-modal');
  const analyticsBox = document.getElementById('consent-analytics') as HTMLInputElement | null;
  const embedsBox = document.getElementById('consent-embeds') as HTMLInputElement | null;
  let lastFocusedTrigger: HTMLElement | null = null;

  const setBannerVisible = (visible: boolean) => {
    if (banner) banner.hidden = !visible;
    document.body.classList.toggle('has-cookie-banner', visible);
  };

  const getFocusableInModal = (): HTMLElement[] => {
    if (!modal) return [];
    return Array.from(
      modal.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  };

  const syncInputs = (state: ConsentState | null) => {
    if (analyticsBox) analyticsBox.checked = Boolean(state?.analytics);
    if (embedsBox) embedsBox.checked = Boolean(state?.embeds);
  };

  const openModal = (trigger?: HTMLElement | null) => {
    lastFocusedTrigger = trigger || (document.activeElement as HTMLElement | null);
    syncInputs(readConsent());
    if (modal) modal.hidden = false;
    setBannerVisible(false);
    getFocusableInModal()[0]?.focus();
  };

  const closeModal = () => {
    if (modal) modal.hidden = true;
    if (!readConsent()) setBannerVisible(true);
    lastFocusedTrigger?.focus();
    lastFocusedTrigger = null;
  };

  const existing = readConsent();
  if (!existing) {
    setBannerVisible(true);
  } else {
    setBannerVisible(false);
    window.dispatchEvent(new CustomEvent('tsauto:consent-changed', { detail: existing }));
  }

  document.querySelectorAll('[data-cookie-accept]').forEach((btn) => {
    btn.addEventListener('click', () => {
      writeConsent(true, true);
      setBannerVisible(false);
      if (modal) modal.hidden = true;
      lastFocusedTrigger?.focus();
      lastFocusedTrigger = null;
    });
  });

  document.querySelectorAll('[data-cookie-reject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      writeConsent(false, false);
      setBannerVisible(false);
      if (modal) modal.hidden = true;
      lastFocusedTrigger?.focus();
      lastFocusedTrigger = null;
    });
  });

  document.querySelectorAll<HTMLElement>('[data-cookie-manage], [data-open-cookie-settings]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  document.querySelectorAll('[data-cookie-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.querySelectorAll('[data-cookie-save]').forEach((btn) => {
    btn.addEventListener('click', () => {
      writeConsent(Boolean(analyticsBox?.checked), Boolean(embedsBox?.checked));
      setBannerVisible(false);
      if (modal) modal.hidden = true;
      lastFocusedTrigger?.focus();
      lastFocusedTrigger = null;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = getFocusableInModal();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

// 4. HomePage interactions (price filters, click-to-quote, mobile sticky bar, map, quote form)
function initHomeInteractions() {
  // Price table category filters
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-price-filter]');
  const priceRows = document.querySelectorAll<HTMLTableRowElement>('[data-price-table] tbody tr');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-price-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      priceRows.forEach((row) => {
        const cat = row.getAttribute('data-price-cat');
        row.hidden = selected !== 'all' && cat !== selected;
      });
    });
  });

  // Service card & price row click-to-quote prefill
  const categorySelect = document.getElementById('q-category') as HTMLSelectElement | null;
  const messageBox = document.getElementById('q-message') as HTMLTextAreaElement | null;
  const regInput = document.getElementById('q-reg') as HTMLInputElement | null;

  document.querySelectorAll<HTMLElement>('[data-prefill-category]').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = el.getAttribute('data-prefill-category');
      const service = el.getAttribute('data-prefill-service');
      if (categorySelect && cat) categorySelect.value = cat;
      if (messageBox && service && !messageBox.value.trim()) {
        messageBox.value = `${service}: `;
      }
      window.setTimeout(() => regInput?.focus({ preventScroll: true }), 350);
    });
  });

  // Native <dialog> lightbox for workshop gallery photos
  const lightbox = document.getElementById('gallery-lightbox') as HTMLDialogElement | null;
  const lightboxImg = lightbox?.querySelector<HTMLImageElement>('[data-lightbox-dialog-img]') || null;
  const lightboxTag = lightbox?.querySelector<HTMLElement>('[data-lightbox-dialog-tag]') || null;
  const lightboxCaption = lightbox?.querySelector<HTMLElement>('[data-lightbox-dialog-caption]') || null;
  const lightboxCloseBtn = lightbox?.querySelector<HTMLButtonElement>('[data-lightbox-close]') || null;
  let lastGalleryTrigger: HTMLElement | null = null;

  if (lightbox && lightboxImg) {
    document.querySelectorAll<HTMLButtonElement>('[data-lightbox-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const img = trigger.querySelector('img');
        if (!img) return;
        lastGalleryTrigger = trigger;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        if (lightboxTag) lightboxTag.textContent = trigger.getAttribute('data-lightbox-tag') || '';
        if (lightboxCaption) lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';
        lightbox.showModal();
      });
    });

    lightboxCloseBtn?.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (ev) => {
      if (ev.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => {
      lastGalleryTrigger?.focus();
      lastGalleryTrigger = null;
    });
  }

  // Sticky mobile bar auto-hide when quote form enters viewport
  const mobileBar = document.querySelector<HTMLElement>('[data-mobile-sticky-bar]');
  const quoteSection = document.getElementById('hinnaparing');
  if (mobileBar && quoteSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries.some((entry) => entry.isIntersecting);
        mobileBar.classList.toggle('is-hidden', inView);
      },
      { threshold: 0.12 }
    );
    observer.observe(quoteSection);
  }

  // Privacy-first OpenStreetMap loader
  const mapContainer = document.querySelector<HTMLElement>('[data-map-container]');
  const mapPlaceholder = document.querySelector<HTMLElement>('[data-map-placeholder]');
  const loadMapBtn = document.querySelector<HTMLButtonElement>('[data-load-map]');

  const mountMapIframe = () => {
    if (!mapContainer || mapContainer.querySelector('iframe')) return;
    const src = mapContainer.getAttribute('data-map-src') || '';
    const title = mapContainer.getAttribute('data-map-title') || 'Workshop Map';
    if (!src) return;
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = title;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer';
    iframe.className = 'map-iframe';
    if (mapPlaceholder) mapPlaceholder.hidden = true;
    mapContainer.appendChild(iframe);
  };

  const unmountMapIframe = () => {
    if (!mapContainer) return;
    mapContainer.querySelector('iframe')?.remove();
    if (mapPlaceholder) mapPlaceholder.hidden = false;
  };

  loadMapBtn?.addEventListener('click', mountMapIframe);
  window.addEventListener('tsauto:consent-changed', (ev) => {
    const detail = (ev as CustomEvent<{ embeds?: boolean }>).detail;
    if (detail?.embeds) {
      mountMapIframe();
    } else if (detail && detail.embeds === false) {
      unmountMapIframe();
    }
  });

  // Free Quote form validation, Turnstile loader, and Worker submission
  const form = document.getElementById('quote-form') as HTMLFormElement | null;
  if (!form) return;

  const successBox = document.getElementById('quote-success') as HTMLElement | null;
  const formBanner = document.getElementById('q-form-error') as HTMLElement | null;
  const errorTextEl = formBanner?.querySelector('[data-error-text]') as HTMLElement | null;
  const errorMailtoEl = formBanner?.querySelector<HTMLAnchorElement>('[data-error-mailto]') || null;
  const successMailtoEl = successBox?.querySelector<HTMLAnchorElement>('[data-success-mailto]') || null;
  const submitBtn = document.querySelector<HTMLButtonElement>('[data-quote-submit]');
  const resetBtn = document.querySelector<HTMLButtonElement>('[data-quote-reset]');

  const siteKey = form.getAttribute('data-turnstile-sitekey') || '';
  const turnstileSlot = document.getElementById('turnstile-slot');
  if (siteKey) {
    if (turnstileSlot) {
      turnstileSlot.setAttribute('data-sitekey', siteKey);
      turnstileSlot.hidden = false;
    }
    if (!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
      const tsScript = document.createElement('script');
      tsScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      tsScript.async = true;
      tsScript.defer = true;
      document.head.appendChild(tsScript);
    }
  }

  const errors = JSON.parse(form.getAttribute('data-errors') || '{}') as Record<string, string>;
  const submittingText = form.getAttribute('data-submitting') || 'Sending...';
  const submitLabel = form.getAttribute('data-submit-label') || 'Send';
  const emailTo = form.getAttribute('data-email-to') || 'tsautoteenindus@gmail.com';

  const buildMailtoHref = (payload: {
    name: string;
    phone: string;
    email: string;
    vehicleMakeModel: string;
    vehicleYear: string;
    regOrVin: string;
    category: string;
    message: string;
  }) => {
    const vehicle = payload.vehicleMakeModel || payload.regOrVin;
    const subject = `Hinnapäring: ${vehicle} (${payload.name})`;
    const body = [
      `Nimi / Name: ${payload.name}`,
      `Telefon / Phone: ${payload.phone}`,
      `E-post / Email: ${payload.email}`,
      `Auto / Vehicle: ${payload.vehicleMakeModel || '-'}${payload.vehicleYear ? ` (${payload.vehicleYear})` : ''}`,
      `Reg / VIN: ${payload.regOrVin || '-'}`,
      `Kategooria / Category: ${payload.category}`,
      '',
      payload.message,
    ].join('\n');
    return `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const setFieldError = (id: string, msg: string) => {
    const errEl = document.getElementById(`${id}-err`);
    const inputEl = document.getElementById(id);
    if (errEl) errEl.textContent = msg;
    if (inputEl) inputEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  const clearAllErrors = () => {
    ['q-name', 'q-phone', 'q-email', 'q-vehicle', 'q-message', 'q-privacy'].forEach((id) =>
      setFieldError(id, '')
    );
    document.getElementById('q-reg')?.setAttribute('aria-invalid', 'false');
    if (formBanner) formBanner.hidden = true;
    if (errorTextEl) errorTextEl.textContent = '';
    if (errorMailtoEl) errorMailtoEl.hidden = true;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAllErrors();

    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const vehicleMakeModel = String(fd.get('vehicleMakeModel') || '').trim();
    const vehicleYear = String(fd.get('vehicleYear') || '').trim();
    const regOrVin = String(fd.get('regOrVin') || '').trim();
    const category = String(fd.get('category') || 'maintenance');
    const message = String(fd.get('message') || '').trim();
    const privacyAccepted = fd.get('privacyAccepted') === 'on';

    let firstInvalid: HTMLElement | null = null;
    const fail = (id: string, msg: string) => {
      setFieldError(id, msg);
      if (!firstInvalid) firstInvalid = document.getElementById(id);
    };

    if (name.length < 2) fail('q-name', errors.name || 'Required');
    if (!/^[+\d\s().-]{6,25}$/.test(phone)) fail('q-phone', errors.phone || 'Invalid phone');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('q-email', errors.email || 'Invalid email');
    if (vehicleMakeModel.length < 2 && regOrVin.length < 3) {
      setFieldError('q-vehicle', errors.vehicleOrReg || 'Required');
      document.getElementById('q-reg')?.setAttribute('aria-invalid', 'true');
      if (!firstInvalid) firstInvalid = document.getElementById('q-reg');
    }
    if (message.length < 10) fail('q-message', errors.message || 'Too short');
    if (!privacyAccepted) fail('q-privacy', errors.privacy || 'Required');

    if (firstInvalid) {
      (firstInvalid as HTMLElement).focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = submittingText;
    }

    const payload = {
      lang: String(fd.get('lang') || 'et'),
      name,
      phone,
      email,
      vehicleMakeModel,
      vehicleYear,
      regOrVin,
      category,
      message,
      privacyAccepted,
      marketingOptIn: fd.get('marketingOptIn') === 'on',
      website: String(fd.get('website') || ''),
      turnstileToken: String(fd.get('cf-turnstile-response') || ''),
    };
    const mailtoHref = buildMailtoHref(payload);

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (res.ok && data.ok) {
        form.hidden = true;
        if (successMailtoEl) {
          if (data.delivered === false) {
            successMailtoEl.href = mailtoHref;
            successMailtoEl.hidden = false;
          } else {
            successMailtoEl.hidden = true;
          }
        }
        if (successBox) successBox.hidden = false;
      } else if (formBanner && errorTextEl) {
        errorTextEl.textContent = data.error || errors.generic || 'Submission failed.';
        if (errorMailtoEl) {
          errorMailtoEl.href = mailtoHref;
          errorMailtoEl.hidden = false;
        }
        formBanner.hidden = false;
      }
    } catch {
      if (formBanner && errorTextEl) {
        errorTextEl.textContent = errors.network || 'Network error.';
        if (errorMailtoEl) {
          errorMailtoEl.href = mailtoHref;
          errorMailtoEl.hidden = false;
        }
        formBanner.hidden = false;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitLabel;
      }
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    clearAllErrors();
    form.hidden = false;
    if (successBox) successBox.hidden = true;
  });
}

// Run all initializers cleanly
initMobileDrawer();
initLiveStatus();
initCookieConsent();
initHomeInteractions();
