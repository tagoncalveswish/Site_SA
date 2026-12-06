/* Self Amor Club — language switch, events, sign-up form and navigation. */
(function () {
  'use strict';

  const I18N = window.SAC_I18N || { en: {} };
  const EVENTS = Array.isArray(window.SAC_EVENTS) ? window.SAC_EVENTS : [];
  const CONFIG = window.SAC_CONFIG || {};

  const LANGS = ['en', 'pt'];
  const HTML_LANG = { en: 'en', pt: 'pt-PT' };
  const LOCALE = { en: 'en-GB', pt: 'pt-PT' };
  const STORAGE_KEY = 'sac-lang';
  const PILLAR_NAMES = { crafts: 'Crafts', wellness: 'Wellness', community: 'Community' };
  const INSTAGRAM_URL = 'https://www.instagram.com/selfamor.club/';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = { lang: 'en', filter: 'all' };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const header = $('.site-header');
  const navToggle = $('.nav-toggle');
  const form = $('#signup-form');
  const formStatus = $('#form-status');
  const formSuccess = $('#form-success');

  /* ---------------------------------------------------------------- i18n */

  function t(key, vars) {
    let s = (I18N[state.lang] || {})[key];
    if (s == null) s = (I18N.en || {})[key];
    if (s == null) return key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }

  // Bilingual data fields: { en: '...', pt: '...' } or a plain string.
  const pick = (v) => (v == null ? '' : typeof v === 'string' ? v : (v[state.lang] || v.en || ''));

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  function initialLang() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) { /* storage unavailable */ }
    return 'en'; // English is the default language
  }

  function applyTranslations() {
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => (s || '').trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    document.documentElement.lang = HTML_LANG[state.lang];
    document.title = t('meta.title');
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    $$('[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
    });
  }

  function setLang(lang, persist) {
    state.lang = LANGS.includes(lang) ? lang : 'en';

    if (persist) {
      try { window.localStorage.setItem(STORAGE_KEY, state.lang); } catch (e) { /* ignore */ }
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', state.lang);
          window.history.replaceState(null, '', url);
        }
      } catch (e) { /* ignore */ }
    }

    applyTranslations();
    renderEvents();
    renderSpotlight();
    refreshNavLabel();
    refreshFormTexts();
  }

  /* -------------------------------------------------------------- events */

  function parseDate(str) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  }

  function startOfToday() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  const fmt = (date, opts) => new Intl.DateTimeFormat(LOCALE[state.lang], opts).format(date);

  // Visible events: hidden ones and past dates are left out; dated events first, in date order.
  function upcomingEvents() {
    const today = startOfToday();
    return EVENTS
      .map((e, i) => Object.assign({}, e, { _date: parseDate(e.date), _i: i }))
      .filter((e) => !e.hidden && (!e._date || e._date >= today))
      .sort((a, b) => {
        if (a._date && b._date) return a._date - b._date;
        if (a._date) return -1;
        if (b._date) return 1;
        return a._i - b._i;
      });
  }

  function dateLabel(e) {
    if (!e._date) return t('events.tba');
    const d = fmt(e._date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
    return e.time ? d + ' · ' + e.time : d;
  }

  function metaRow(icon, label, value) {
    return '<div><dt><svg class="i" aria-hidden="true"><use href="#i-' + icon + '"></use></svg>' +
      '<span class="visually-hidden">' + esc(label) + '</span></dt><dd>' + esc(value) + '</dd></div>';
  }

  function actionButton(e, cls) {
    if (e.link) {
      return '<a class="btn ' + cls.link + '" href="' + esc(e.link) + '" target="_blank" rel="noopener">' +
        esc(t('events.book')) + '</a>';
    }
    return '<button type="button" class="btn ' + cls.interest + '" data-interest="' +
      esc((e.interests || []).join(' ')) + '">' + esc(t('events.interested')) + '</button>';
  }

  // Date, place and price rows. An event with no date and no place shows only its "Coming soon" badge.
  function metaRows(e) {
    const place = pick(e.location);
    const price = pick(e.price);
    const rows = [];
    if (e._date) rows.push(metaRow('calendar', t('events.date'), dateLabel(e)));
    if (place || e._date) rows.push(metaRow('pin', t('events.place'), place || t('events.tba')));
    if (price) rows.push(metaRow('tag', t('events.price'), price));
    return rows.length ? '<dl class="event-meta">' + rows.join('') + '</dl>' : '';
  }

  // Photos are decorative here: the title right below says what the event is.
  const photoHTML = (src) =>
    '<img class="event-photo" src="' + esc(src) + '" width="704" height="528" alt="" loading="lazy" decoding="async">';

  function cardHTML(e) {
    const badge = e._date ? fmt(e._date, { day: 'numeric', month: 'short' }) : t('events.comingSoon');
    const media = e.image
      ? '<div class="event-media">' + photoHTML(e.image)
      : '<div class="event-media event-media--icon"><svg class="event-icon" aria-hidden="true"><use href="#i-' + esc(e.icon || 'canvas') + '"></use></svg>';
    return (
      '<article class="event-card event-card--' + esc(e.pillar) + '" data-pillar="' + esc(e.pillar) + '">' +
        media +
          '<span class="event-badge' + (e._date ? ' event-badge--date' : '') + '">' + esc(badge) + '</span>' +
        '</div>' +
        '<div class="event-body">' +
          '<p class="event-pillar"><span class="dot dot--' + esc(e.pillar) + '" aria-hidden="true"></span>' +
            esc(PILLAR_NAMES[e.pillar] || '') + '</p>' +
          '<h3 class="event-title">' + esc(pick(e.title)) + '</h3>' +
          '<p class="event-desc">' + esc(pick(e.description)) + '</p>' +
          metaRows(e) +
          actionButton(e, { link: 'btn-primary btn-small', interest: 'btn-outline btn-small' }) +
        '</div>' +
      '</article>'
    );
  }

  function renderEvents() {
    const grid = $('#event-grid');
    if (!grid) return;
    grid.innerHTML = upcomingEvents().map(cardHTML).join('');
    applyFilter();
  }

  function applyFilter() {
    let visible = 0;
    $$('#event-grid .event-card').forEach((card) => {
      const show = state.filter === 'all' || card.dataset.pillar === state.filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const empty = $('#events-empty');
    if (empty) empty.hidden = visible > 0;
    $$('[data-filter]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === state.filter));
    });
  }

  const calendarHTML = (top, big, bottom) =>
    '<div class="spot-cal" aria-hidden="true">' +
      '<span class="cal-top">' + esc(top) + '</span>' +
      '<span class="cal-big">' + esc(big) + '</span>' +
      '<span class="cal-bottom">' + esc(bottom) + '</span>' +
    '</div>';

  // Highlights the next dated event; until there is one, invites people to vote in the form.
  function renderSpotlight() {
    const box = $('#spotlight');
    if (!box) return;
    const next = upcomingEvents().find((e) => e._date);

    if (!next) {
      box.classList.remove('spotlight--event');
      box.innerHTML =
        '<div class="spot-copy">' +
          '<p class="kicker">' + esc(t('spot.kicker')) + '</p>' +
          '<h3 class="spot-title">' + esc(t('spot.tbaTitle')) + '</h3>' +
          '<p class="spot-text">' + esc(t('spot.tbaText')) + '</p>' +
          '<div class="spot-actions"><a class="btn btn-primary" href="#join">' + esc(t('spot.tbaCta')) +
            '<svg class="i" aria-hidden="true"><use href="#i-heart"></use></svg></a></div>' +
        '</div>' +
        calendarHTML(t('spot.calTop'), '?', t('spot.calTba'));
      return;
    }

    const days = Math.round((next._date - startOfToday()) / 864e5);
    const when = days === 0 ? t('spot.today') : days === 1 ? t('spot.tomorrow') : t('spot.inDays', { n: days });
    const place = pick(next.location);
    const price = pick(next.price);
    const metaItem = (icon, text) =>
      '<li><svg class="i" aria-hidden="true"><use href="#i-' + icon + '"></use></svg>' + esc(text) + '</li>';

    box.classList.toggle('spotlight--event', Boolean(next.image));
    box.innerHTML =
      (next.image ? '<div class="spot-photo">' + photoHTML(next.image) + '</div>' : '') +
      '<div class="spot-copy">' +
        '<p class="kicker">' + esc(t('spot.kicker')) + '</p>' +
        '<span class="spot-when">' + esc(when) + '</span>' +
        '<h3 class="spot-title">' + esc(pick(next.title)) + '</h3>' +
        '<p class="spot-text">' + esc(pick(next.description)) + '</p>' +
        '<ul class="spot-meta">' +
          metaItem('calendar', dateLabel(next)) +
          (place ? metaItem('pin', place) : '') +
          (price ? metaItem('tag', price) : '') +
        '</ul>' +
        '<div class="spot-actions">' + actionButton(next, { link: 'btn-primary', interest: 'btn-primary' }) + '</div>' +
      '</div>' +
      calendarHTML(fmt(next._date, { month: 'long' }), String(next._date.getDate()), fmt(next._date, { weekday: 'long' }));
  }

  // "I'm interested": tick the matching interests in the form and take the visitor there.
  function selectInterests(values) {
    if (form) {
      values.forEach((value) => {
        const input = form.querySelector('input[name="interests"][value="' + CSS.escape(value) + '"]');
        if (!input) return;
        input.checked = true;
        const chip = input.closest('.check-chip');
        if (chip) {
          chip.classList.remove('is-flash');
          void chip.offsetWidth; // restart the animation
          chip.classList.add('is-flash');
        }
      });
    }
    const join = $('#join');
    if (join) join.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    const name = $('#f-name');
    if (name && form && !form.hidden) {
      window.setTimeout(() => name.focus({ preventScroll: true }), reduceMotion ? 0 : 700);
    }
  }

  /* ---------------------------------------------------------- navigation */

  function refreshNavLabel() {
    if (!navToggle) return;
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
  }

  function setNav(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    refreshNavLabel();
  }

  function setupReveal() {
    const els = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------- form */

  function fieldError(input, key) {
    const err = document.getElementById(input.id + '-error');
    if (!err) return;
    if (key) {
      input.setAttribute('aria-invalid', 'true');
      err.dataset.key = key;
      err.textContent = t(key);
      err.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      delete err.dataset.key;
      err.textContent = '';
      err.hidden = true;
    }
  }

  function validate() {
    const field = (name) => form.elements.namedItem(name);
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const rules = [
      [field('name'), (el) => (el.value.trim() ? null : 'form.errRequired')],
      [field('city'), (el) => (el.value.trim() ? null : 'form.errRequired')],
      [field('email'), (el) => (!el.value.trim() ? 'form.errRequired' : emailOk(el.value.trim()) ? null : 'form.errEmail')],
      [field('consent'), (el) => (el.checked ? null : 'form.errConsent')]
    ];
    let firstInvalid = null;
    rules.forEach(([el, rule]) => {
      const key = rule(el);
      fieldError(el, key);
      if (key && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function showStatus(kind) {
    if (!formStatus) return;
    const dm = CONFIG.instagramDmUrl || INSTAGRAM_URL;
    formStatus.dataset.kind = kind;
    formStatus.classList.toggle('form-status--error', kind === 'error');
    formStatus.innerHTML =
      '<p>' + esc(t(kind === 'error' ? 'form.errGeneric' : 'form.notConfigured')) + '</p>' +
      '<a class="btn btn-primary btn-small" href="' + esc(dm) + '" target="_blank" rel="noopener">' +
        '<svg class="i" aria-hidden="true"><use href="#i-instagram"></use></svg>' + esc(t('form.dmCta')) + '</a>';
    formStatus.hidden = false;
  }

  function refreshFormTexts() {
    $$('.field-error[data-key]').forEach((err) => { err.textContent = t(err.dataset.key); });
    if (formStatus && !formStatus.hidden && formStatus.dataset.kind) showStatus(formStatus.dataset.kind);
    const label = form && form.querySelector('.btn-label');
    if (label && form.classList.contains('is-sending')) label.textContent = t('form.sending');
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    if (formStatus) formStatus.hidden = true;
    if (!validate()) return;
    if (form.elements.namedItem('_gotcha').value) return; // spam bot

    const endpoint = (CONFIG.formEndpoint || '').trim();
    if (!endpoint) {
      showStatus('notConfigured');
      return;
    }

    const button = form.querySelector('[type="submit"]');
    const label = form.querySelector('.btn-label');
    button.disabled = true;
    form.classList.add('is-sending');
    label.textContent = t('form.sending');

    try {
      const data = new FormData(form);
      data.append('language', state.lang);
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.hidden = true;
      formSuccess.hidden = false;
      formSuccess.focus();
    } catch (err) {
      showStatus('error');
    } finally {
      button.disabled = false;
      form.classList.remove('is-sending');
      label.textContent = t('form.submit');
    }
  }

  function setupForm() {
    if (!form) return;
    form.addEventListener('submit', onSubmit);
    form.addEventListener('input', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true') fieldError(e.target, null);
    });
    form.addEventListener('change', (e) => {
      if (e.target.name === 'consent' && e.target.checked) fieldError(e.target, null);
    });

    const whatsapp = $('#f-whatsapp');
    const phoneField = $('#phone-field');
    if (whatsapp && phoneField) {
      const sync = () => {
        phoneField.hidden = !whatsapp.checked;
        whatsapp.setAttribute('aria-expanded', String(whatsapp.checked));
      };
      whatsapp.addEventListener('change', sync);
      sync();
    }
  }

  /* ---------------------------------------------------------------- init */

  function init() {
    $$('[data-lang]').forEach((btn) => btn.addEventListener('click', () => setLang(btn.dataset.lang, true)));

    $$('[data-filter]').forEach((btn) => btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      applyFilter();
    }));

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-interest]');
      if (!btn) return;
      e.preventDefault();
      selectInterests(btn.dataset.interest.split(/\s+/).filter(Boolean));
    });

    if (navToggle) {
      navToggle.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
    }
    $$('.site-nav a').forEach((a) => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header && header.classList.contains('nav-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
    const desktop = window.matchMedia('(min-width: 961px)');
    const closeOnDesktop = (e) => { if (e.matches) setNav(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', closeOnDesktop);
    else if (desktop.addListener) desktop.addListener(closeOnDesktop);

    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    setupForm();
    setLang(initialLang(), false);
    setupReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
