/* School Gradebook internationalization foundation.
 * UI language preference is deliberately stored separately from the encrypted gradebook.
 * A locale is user-selectable only after its complete UI translation has passed review.
 */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'sgb-language-preference-v1';
  const DEFAULT_LOCALE = 'el';
  const CATALOGS = Object.freeze({
    el: Object.freeze({
      'app.name': 'Σχολικό Βαθμολόγιο',
      'common.cancel': 'Ακύρωση',
      'common.save': 'Αποθήκευση',
      'common.close': 'Κλείσιμο',
      'common.delete': 'Διαγραφή',
      'common.edit': 'Επεξεργασία',
      'common.loading': 'Φόρτωση…',
      'common.error': 'Σφάλμα',
      'common.yes': 'Ναι',
      'common.no': 'Όχι',
      'grades.count': '{count} βαθμοί',
      'nav.overview': 'Επισκόπηση',
      'nav.students': 'Μαθητές',
      'nav.grades': 'Βαθμολόγιο',
      'nav.calendar': 'Ημερολόγιο',
      'nav.reports': 'Αναφορές & δεδομένα',
      'nav.help': 'Βοήθεια & οδηγίες',
      'settings.language': 'Γλώσσα εφαρμογής',
      'settings.language.description': 'Η γλώσσα της διεπαφής δεν αλλάζει τα δεδομένα που έχεις καταχωρίσει.',
      'language.el': 'Ελληνικά',
      'language.en': 'Αγγλικά',
      'language.fr': 'Γαλλικά',
      'language.de': 'Γερμανικά',
      'language.it': 'Ιταλικά',
      'language.es': 'Ισπανικά',
      'errors.languageUnavailable': 'Η συγκεκριμένη γλώσσα δεν είναι ακόμη διαθέσιμη σε ολόκληρη την εφαρμογή.'
    }),
    en: Object.freeze({
      'app.name': 'School Gradebook',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.close': 'Close',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.loading': 'Loading…',
      'common.error': 'Error',
      'common.yes': 'Yes',
      'common.no': 'No',
      'grades.count': '{count} grades',
      'nav.overview': 'Overview',
      'nav.students': 'Students',
      'nav.grades': 'Gradebook',
      'nav.calendar': 'Calendar',
      'nav.reports': 'Reports & data',
      'nav.help': 'Help & guidance',
      'settings.language': 'Application language',
      'settings.language.description': 'The interface language does not change the data you have entered.',
      'language.el': 'Greek',
      'language.en': 'English',
      'language.fr': 'French',
      'language.de': 'German',
      'language.it': 'Italian',
      'language.es': 'Spanish',
      'errors.languageUnavailable': 'This language is not yet available throughout the entire application.'
    })
  });

  // Only fully translated and reviewed locales belong in this list.
  const AVAILABLE_LOCALES = Object.freeze(['el']);
  const LOCALE_TAGS = Object.freeze({
    el: 'el-GR',
    en: 'en-GB',
    fr: 'fr-FR',
    de: 'de-DE',
    it: 'it-IT',
    es: 'es-ES'
  });

  function normalizeLocale(value) {
    const candidate = String(value || '').trim().toLowerCase().split(/[-_]/)[0];
    return Object.prototype.hasOwnProperty.call(LOCALE_TAGS, candidate) ? candidate : DEFAULT_LOCALE;
  }

  function readPreference() {
    try {
      const stored = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      return AVAILABLE_LOCALES.includes(stored) ? stored : DEFAULT_LOCALE;
    } catch (_) {
      return DEFAULT_LOCALE;
    }
  }

  let currentLocale = readPreference();

  function translate(key, params, locale) {
    const selected = normalizeLocale(locale || currentLocale);
    const message = (CATALOGS[selected] && CATALOGS[selected][key]) || CATALOGS.el[key] || key;
    if (!params || typeof params !== 'object') return message;
    return message.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    );
  }

  function setLocale(locale) {
    const selected = normalizeLocale(locale);
    if (!AVAILABLE_LOCALES.includes(selected)) {
      return { ok: false, locale: currentLocale, reason: 'not-fully-translated' };
    }
    if (selected === currentLocale) return { ok: true, locale: currentLocale, changed: false };
    currentLocale = selected;
    try {
      if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, selected);
    } catch (_) {
      // The application remains usable when browser storage is unavailable.
    }
    if (root.document && root.document.documentElement) {
      root.document.documentElement.lang = LOCALE_TAGS[selected];
    }
    if (typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function') {
      root.dispatchEvent(new root.CustomEvent('gradebook:localechange', { detail: { locale: selected } }));
    }
    return { ok: true, locale: currentLocale, changed: true };
  }

  function formatDate(value, options) {
    if (!value) return '';
    const date = value instanceof Date ? value : new Date(String(value).length === 10 ? String(value) + 'T12:00:00' : value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(LOCALE_TAGS[currentLocale], options || {
      day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(date);
  }

  function formatNumber(value, options) {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    return new Intl.NumberFormat(LOCALE_TAGS[currentLocale], options || {}).format(number);
  }

  const api = Object.freeze({
    defaultLocale: DEFAULT_LOCALE,
    availableLocales: AVAILABLE_LOCALES,
    catalogLocales: Object.freeze(Object.keys(CATALOGS)),
    localeTags: LOCALE_TAGS,
    storageKey: STORAGE_KEY,
    getLocale: () => currentLocale,
    getLocaleTag: () => LOCALE_TAGS[currentLocale],
    t: translate,
    setLocale,
    formatDate,
    formatNumber
  });

  root.SchoolGradebookI18n = api;
  if (root.document && root.document.documentElement) {
    root.document.documentElement.lang = LOCALE_TAGS[currentLocale];
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
