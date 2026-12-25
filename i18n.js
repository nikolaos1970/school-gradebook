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
      'errors.languageUnavailable': 'Η συγκεκριμένη γλώσσα δεν είναι ακόμη διαθέσιμη σε ολόκληρη την εφαρμογή.',
      'view.dashboard.kicker': 'ΚΑΛΩΣ ΗΡΘΕΣ',
      'view.dashboard.title': 'Επισκόπηση',
      'view.students.kicker': 'ΟΡΓΑΝΩΣΗ ΤΑΞΗΣ',
      'view.students.title': 'Μητρώο μαθητών',
      'view.grades.kicker': 'ΑΞΙΟΛΟΓΗΣΗ',
      'view.grades.title': 'Βαθμολόγιο',
      'view.calendar.kicker': 'ΠΡΟΓΡΑΜΜΑΤΙΣΜΟΣ',
      'view.calendar.title': 'Ημερολόγιο καθηγητή',
      'view.reports.kicker': 'ΕΛΕΓΧΟΣ & ΑΣΦΑΛΕΙΑ',
      'view.reports.title': 'Αναφορές & δεδομένα',
      'view.help.kicker': 'ΟΔΗΓΙΕΣ & ΥΠΟΣΤΗΡΙΞΗ',
      'view.help.title': 'Βοήθεια',
      'students.edit': 'Επεξεργασία',
      'students.grades': 'Βαθμοί',
      'students.profile': 'Καρτέλα',
      'students.resultCount': '{shown} από {total} μαθητές',
      'students.empty.title': 'Δεν υπάρχουν μαθητές ακόμη',
      'students.empty.body': 'Πρόσθεσε μαθητές ή εισήγαγε μια λίστα CSV.',
      'grades.empty': 'Δεν υπάρχουν αξιολογήσεις. Πρόσθεσε μία νέα.',
      'grades.student': 'Μαθητής',
      'grades.average': 'Μέσος όρος',
      'grades.count': '{count} μαθητές',
      'grades.noStudents': 'Δεν υπάρχουν μαθητές στο επιλεγμένο τμήμα.',
      'grades.assessment': 'Αξιολόγηση',
      'calendar.today': 'Σήμερα',
      'calendar.noUpcoming.title': 'Δεν υπάρχουν προσεχείς καταχωρίσεις',
      'calendar.noUpcoming.body': 'Πρόσθεσε μια υπενθύμιση στο ημερολόγιο.',
      'calendar.mon': 'ΔΕΥ', 'calendar.tue': 'ΤΡΙ', 'calendar.wed': 'ΤΕΤ', 'calendar.thu': 'ΠΕΜ', 'calendar.fri': 'ΠΑΡ', 'calendar.sat': 'ΣΑΒ', 'calendar.sun': 'ΚΥΡ',
      'calendar.entriesShort': '{count} καταχ.',
      'calendar.empty.title': 'Ελεύθερη ημέρα',
      'calendar.empty.body': 'Δεν έχεις προγραμματίσει κάτι για αυτή την ημερομηνία.',
      'calendar.noNotes': 'Χωρίς πρόσθετες σημειώσεις',
      'event.lesson': 'Μάθημα',
      'event.exam': 'Διαγώνισμα',
      'event.task': 'Εργασία',
      'event.reminder': 'Υπενθύμιση',
      'event.other': 'Άλλο',
      'event.generic': 'Καταχώριση',
      'report.students': 'Μαθητές',
      'report.grades': 'Βαθμοί',
      'report.studentAverage': 'Μέσος όρος μαθητών',
      'report.weightedAverage': 'Σταθμισμένος Μ.Ο.',
      'report.noStudents': 'Δεν υπάρχουν μαθητές.',
      'report.noAssessments': 'Δεν υπάρχουν αξιολογήσεις.',
      'overview.noName': 'Χωρίς όνομα',
      'overview.noSubjects': 'Δεν υπάρχουν μαθήματα σε αυτή την τάξη.',
      'overview.chooseSubject': 'Επίλεξε τουλάχιστον ένα μάθημα για να εμφανιστεί η αναφορά.',
      'context.unset': 'Δεν έχει οριστεί πλαίσιο'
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
      'errors.languageUnavailable': 'This language is not yet available throughout the entire application.',
      'view.dashboard.kicker': 'WELCOME',
      'view.dashboard.title': 'Overview',
      'view.students.kicker': 'CLASS ORGANIZATION',
      'view.students.title': 'Student register',
      'view.grades.kicker': 'ASSESSMENT',
      'view.grades.title': 'Gradebook',
      'view.calendar.kicker': 'SCHEDULING',
      'view.calendar.title': 'Teacher calendar',
      'view.reports.kicker': 'REVIEW & SECURITY',
      'view.reports.title': 'Reports & data',
      'view.help.kicker': 'GUIDANCE & SUPPORT',
      'view.help.title': 'Help',
      'students.edit': 'Edit',
      'students.grades': 'Grades',
      'students.profile': 'Profile',
      'students.resultCount': '{shown} of {total} students',
      'students.empty.title': 'No students yet',
      'students.empty.body': 'Add students or import a CSV list.',
      'grades.empty': 'There are no assessments. Add a new one.',
      'grades.student': 'Student',
      'grades.average': 'Average',
      'grades.count': '{count} students',
      'grades.noStudents': 'There are no students in the selected class.',
      'grades.assessment': 'Assessment',
      'calendar.today': 'Today',
      'calendar.noUpcoming.title': 'No upcoming entries',
      'calendar.noUpcoming.body': 'Add a reminder to the calendar.',
      'calendar.mon': 'MON', 'calendar.tue': 'TUE', 'calendar.wed': 'WED', 'calendar.thu': 'THU', 'calendar.fri': 'FRI', 'calendar.sat': 'SAT', 'calendar.sun': 'SUN',
      'calendar.entriesShort': '{count} items',
      'calendar.empty.title': 'Free day',
      'calendar.empty.body': 'Nothing is scheduled for this date.',
      'calendar.noNotes': 'No additional notes',
      'event.lesson': 'Lesson',
      'event.exam': 'Exam',
      'event.task': 'Assignment',
      'event.reminder': 'Reminder',
      'event.other': 'Other',
      'event.generic': 'Entry',
      'report.students': 'Students',
      'report.grades': 'Grades',
      'report.studentAverage': 'Student average',
      'report.weightedAverage': 'Weighted average',
      'report.noStudents': 'There are no students.',
      'report.noAssessments': 'There are no assessments.',
      'overview.noName': 'Unnamed',
      'overview.noSubjects': 'There are no subjects in this class.',
      'overview.chooseSubject': 'Select at least one subject to display the report.',
      'context.unset': 'No context selected'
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
    return Object.prototype.hasOwnProperty.call(LOCALE_TAGS, candidate) ? candidate : null;
  }

  function readPreference() {
    try {
      const stored = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      return stored && AVAILABLE_LOCALES.includes(stored) ? stored : DEFAULT_LOCALE;
    } catch (_) {
      return DEFAULT_LOCALE;
    }
  }

  let currentLocale = readPreference();

  function translate(key, params) {
    const selected = currentLocale;
    const message = (CATALOGS[selected] && CATALOGS[selected][key]) || CATALOGS.el[key] || key;
    if (!params || typeof params !== 'object') return message;
    return message.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    );
  }

  function setLocale(locale) {
    const selected = normalizeLocale(locale);
    if (!selected || !AVAILABLE_LOCALES.includes(selected)) {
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
    hasKey: (key, locale) => !!(CATALOGS[normalizeLocale(locale)] && Object.prototype.hasOwnProperty.call(CATALOGS[normalizeLocale(locale)], key)),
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
