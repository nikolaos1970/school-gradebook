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
      'context.unset': 'Δεν έχει οριστεί πλαίσιο',
      'lock.eyebrow': 'ΠΡΟΣΩΠΙΚΟΣ ΧΩΡΟΣ ΕΡΓΑΣΙΑΣ',
      'lock.welcome': 'Καλώς ήρθες',
      'lock.help': 'Δημιούργησε PIN για την προστασία των δεδομένων σου.',
      'lock.pinLabel': 'PIN (6–32 ψηφία)',
      'lock.pinConfirm': 'Επιβεβαίωση PIN',
      'lock.createPin': 'Δημιουργία PIN',
      'lock.demoNotice': 'Δοκιμαστικό PIN: 123456. Χρησιμοποίησε το για είσοδο. Το demo περιέχει μόνο πλασματικά δεδομένα και δεν επηρεάζει το προσωπικό σου βαθμολόγιο.',
      'lock.demoLink': 'Δοκίμασε το demo με έτοιμα δεδομένα',
      'lock.resetPin': 'Ξέχασα το PIN – επαναφορά εφαρμογής',
      'lock.privacy': 'Τα δεδομένα κρυπτογραφούνται και παραμένουν σε αυτή τη συσκευή. Φύλαξε το PIN και κράτησε αντίγραφα ασφαλείας.',
      'lock.welcomeBack': 'Καλώς επέστρεψες',
      'lock.unlockHelp': 'Πληκτρολόγησε το PIN σου για να ξεκλειδώσεις το βαθμολόγιο.',
      'lock.createHelp': 'Δημιούργησε PIN για την προστασία των δεδομένων σου.',
      'lock.unlock': 'Ξεκλείδωμα',
      'lock.demoReady': 'Έτοιμο δοκιμαστικό περιβάλλον',
      'lock.demoHelp': 'Για είσοδο στο demo χρησιμοποίησε το σταθερό PIN 123456. Το PIN εμφανίζεται και παρακάτω.',
      'lock.demoEnter': 'Είσοδος στο demo',
      'lock.secureContext': 'Για κρυπτογράφηση απαιτείται HTTPS ή localhost. Άνοιξε την εφαρμογή από ασφαλή σύνδεση.',
      'lock.locked': 'Η εφαρμογή κλειδώθηκε',
      'lock.continueHelp': 'Πληκτρολόγησε το PIN σου για να συνεχίσεις.',
      'lock.pinInvalid': 'Το PIN πρέπει να αποτελείται από 6 έως 32 ψηφία.',
      'lock.pinMismatch': 'Τα PIN δεν ταιριάζουν.',
      'lock.pinIncorrect': 'Το PIN δεν είναι σωστό.',
      'lock.dataReadFailed': 'Δεν ήταν δυνατή η ανάγνωση των δεδομένων. Έλεγξε το PIN ή το backup.',
      'nav.workspace': 'ΧΩΡΟΣ ΕΡΓΑΣΙΑΣ',
      'nav.overview': 'Επισκόπηση',
      'nav.students': 'Μαθητές',
      'nav.grades': 'Βαθμολόγιο',
      'nav.more': 'Περισσότερα',
      'nav.calendar': 'Ημερολόγιο',
      'nav.reports': 'Αναφορές & δεδομένα',
      'nav.help': 'Βοήθεια & οδηγίες',
      'nav.lock': 'Κλείδωμα',
      'nav.menu': 'ΜΕΝΟΥ',
      'nav.allFunctions': 'Όλες οι λειτουργίες',
      'header.welcome': 'ΚΑΛΩΣ ΗΡΘΕΣ',
      'header.localApp': 'Τοπική εφαρμογή',
      'header.quickAdd': '＋ Νέα καταχώριση',
      'dashboard.tagline': 'Η ΔΙΔΑΣΚΑΛΙΑ, ΟΡΓΑΝΩΜΕΝΑ',
      'dashboard.goodWork': 'Καλή συνέχεια!',
      'dashboard.intro': 'Όλα όσα χρειάζεσαι για την τάξη σου, σε ένα ασφαλές σημείο.',
      'dashboard.installTitle': 'Εγκατάστησε το Σχολικό Βαθμολόγιο',
      'dashboard.installDesc': 'Πρόσβαση με ένα πάτημα από την αρχική οθόνη, χωρίς να ψάχνεις ξανά τη διεύθυνση.',
      'dashboard.installButton': 'Εγκατάσταση',
      'dashboard.dismiss': 'Όχι τώρα',
      'dashboard.activeContext': 'ΕΝΕΡΓΟ ΠΛΑΙΣΙΟ',
      'dashboard.schoolYearAndClass': 'Σχολικό έτος και τάξη',
      'dashboard.selectHint': 'Οι επιλογές εφαρμόζονται σε όλη την εφαρμογή',
      'students.sectionTitle': 'Μητρώο μαθητών',
      'students.description': 'Οι μαθητές του επιλεγμένου σχολικού έτους και τμήματος.',
      'students.import': '↑ Εισαγωγή CSV',
      'students.add': '＋ Προσθήκη μαθητή',
      'students.search': '⌕  Αναζήτηση ονόματος ή Α.Μ.',
      'students.number': 'Α/Α',
      'students.fullName': 'Ονοματεπώνυμο',
      'students.registryNumber': 'Αριθμός μητρώου',
      'students.average': 'Μέσος όρος',
      'students.actions': 'Ενέργειες',
      'grades.sectionTitle': 'Βαθμολόγιο τάξης',
      'grades.description': 'Συγκεντρωτική εικόνα αξιολογήσεων ανά μαθητή.',
      'grades.newAssessment': '＋ Νέα αξιολόγηση',
      'grades.print': 'Εκτύπωση / PDF',
      'grades.assessmentLabel': 'Αξιολόγηση',
      'grades.edit': 'Επεξεργασία',
      'grades.delete': 'Διαγραφή',
      'grades.hint': 'Επίλεξε κελί για καταχώριση βαθμού. Επιτρεπτό εύρος 0–20.',
      'calendar.sectionTitle': 'Ημερολόγιο καθηγητή',
      'calendar.description': 'Μαθήματα, διαγωνίσματα, εργασίες και προσωπικές υπενθυμίσεις.',
      'calendar.add': '＋ Νέα καταχώριση',
      'calendar.schedule': 'ΠΡΟΓΡΑΜΜΑ',
      'calendar.selectedDay': 'Επιλεγμένη ημέρα',
      'reports.sectionTitle': 'Αναφορές & δεδομένα',
      'reports.description': 'Εξαγωγή, αντίγραφα ασφαλείας και ρυθμίσεις εφαρμογής',
      'install.appButton': 'Εγκατάσταση εφαρμογής',
      'install.retry': 'Δοκίμασε ξανά την εγκατάσταση',
      'install.started': 'Η εγκατάσταση ξεκίνησε.',
      'update.ready': 'Υπάρχει έτοιμη ενημέρωση. Μπορείς να την εγκαταστήσεις τώρα ή να συνεχίσεις αργότερα.',
      'update.checking': 'Έλεγχος για νέα έκδοση…',
      'update.communicationFailed': 'Δεν ήταν δυνατή η επικοινωνία με τον διακομιστή ενημερώσεων.',
      'update.available': 'Διατίθεται η έκδοση {version}. Η εγκατάσταση παραμένει δική σου επιλογή.',
      'update.latest': 'Χρησιμοποιείς την τελευταία έκδοση ({version}).',
      'update.none': 'Δεν υπάρχει νεότερη έκδοση. ({version})',
      'update.helpAvailable': 'Διατίθεται η έκδοση {version}. Άνοιξε τη Βοήθεια για να επιλέξεις αν θα την εγκαταστήσεις.',
      'update.failed': 'Ο έλεγχος ενημερώσεων απέτυχε.',
      'update.noReady': 'Δεν υπάρχει έτοιμη ενημέρωση. Κάνε νέο έλεγχο.',
      'update.installing': 'Η ενημέρωση εγκαθίσταται…'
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
      'context.unset': 'No context selected',
      'lock.eyebrow': 'PERSONAL WORKSPACE',
      'lock.welcome': 'Welcome',
      'lock.help': 'Create a PIN to protect your data.',
      'lock.pinLabel': 'PIN (6–32 digits)',
      'lock.pinConfirm': 'Confirm PIN',
      'lock.createPin': 'Create PIN',
      'lock.demoNotice': 'Demo PIN: 123456. Use it to sign in. The demo contains fictional data only and does not affect your personal gradebook.',
      'lock.demoLink': 'Try the demo with sample data',
      'lock.resetPin': 'I forgot my PIN – reset application',
      'lock.privacy': 'Your data is encrypted and remains on this device. Keep your PIN safe and make backups.',
      'lock.welcomeBack': 'Welcome back',
      'lock.unlockHelp': 'Enter your PIN to unlock the gradebook.',
      'lock.createHelp': 'Create a PIN to protect your data.',
      'lock.unlock': 'Unlock',
      'lock.demoReady': 'Demo environment ready',
      'lock.demoHelp': 'Use the fixed PIN 123456 to enter the demo. The PIN is also shown below.',
      'lock.demoEnter': 'Enter demo',
      'lock.secureContext': 'HTTPS or localhost is required for encryption. Open the application using a secure connection.',
      'lock.locked': 'The application is locked',
      'lock.continueHelp': 'Enter your PIN to continue.',
      'lock.pinInvalid': 'The PIN must contain 6 to 32 digits.',
      'lock.pinMismatch': 'The PINs do not match.',
      'lock.pinIncorrect': 'The PIN is incorrect.',
      'lock.dataReadFailed': 'The data could not be read. Check the PIN or backup.',
      'nav.workspace': 'WORKSPACE',
      'nav.overview': 'Overview',
      'nav.students': 'Students',
      'nav.grades': 'Gradebook',
      'nav.more': 'More',
      'nav.calendar': 'Calendar',
      'nav.reports': 'Reports & data',
      'nav.help': 'Help & guidance',
      'nav.lock': 'Lock',
      'nav.menu': 'MENU',
      'nav.allFunctions': 'All features',
      'header.welcome': 'WELCOME',
      'header.localApp': 'Local application',
      'header.quickAdd': '＋ New entry',
      'dashboard.tagline': 'TEACHING, ORGANIZED',
      'dashboard.goodWork': 'Keep up the good work!',
      'dashboard.intro': 'Everything you need for your class, in one secure place.',
      'dashboard.installTitle': 'Install School Gradebook',
      'dashboard.installDesc': 'Open it from your home screen with one tap, without having to find the address again.',
      'dashboard.installButton': 'Install',
      'dashboard.dismiss': 'Not now',
      'dashboard.activeContext': 'ACTIVE CONTEXT',
      'dashboard.schoolYearAndClass': 'School year and class',
      'dashboard.selectHint': 'Your selections apply throughout the application',
      'students.sectionTitle': 'Student register',
      'students.description': 'Students in the selected school year and class.',
      'students.import': '↑ Import CSV',
      'students.add': '＋ Add student',
      'students.search': '⌕  Search name or student ID',
      'students.number': 'No.',
      'students.fullName': 'Full name',
      'students.registryNumber': 'Student ID',
      'students.average': 'Average',
      'students.actions': 'Actions',
      'grades.sectionTitle': 'Class gradebook',
      'grades.description': 'A consolidated view of assessments for each student.',
      'grades.newAssessment': '＋ New assessment',
      'grades.print': 'Print / PDF',
      'grades.assessmentLabel': 'Assessment',
      'grades.edit': 'Edit',
      'grades.delete': 'Delete',
      'grades.hint': 'Select a cell to enter a grade. Allowed range: 0–20.',
      'calendar.sectionTitle': 'Teacher calendar',
      'calendar.description': 'Lessons, exams, assignments and personal reminders.',
      'calendar.add': '＋ New entry',
      'calendar.schedule': 'SCHEDULE',
      'calendar.selectedDay': 'Selected day',
      'reports.sectionTitle': 'Reports & data',
      'reports.description': 'Exports, backups and application settings',
      'install.appButton': 'Install application',
      'install.retry': 'Try installing again',
      'install.started': 'Installation has started.',
      'update.ready': 'An update is ready. You can install it now or continue later.',
      'update.checking': 'Checking for updates…',
      'update.communicationFailed': 'Could not contact the update server.',
      'update.available': 'Version {version} is available. Installing it remains your choice.',
      'update.latest': 'You are using the latest version ({version}).',
      'update.none': 'There is no newer version. ({version})',
      'update.helpAvailable': 'Version {version} is available. Open Help to choose whether to install it.',
      'update.failed': 'The update check failed.',
      'update.noReady': 'No update is ready. Check again.',
      'update.installing': 'Installing the update…'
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

  function applyDocument() {
    if (!root.document) return;
    if (root.document.documentElement) root.document.documentElement.lang = LOCALE_TAGS[currentLocale];
    root.document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = translate(element.getAttribute('data-i18n'));
    });
    const attributes = [
      ['data-i18n-placeholder', 'placeholder'],
      ['data-i18n-aria-label', 'aria-label'],
      ['data-i18n-title', 'title']
    ];
    attributes.forEach(([source, target]) => {
      root.document.querySelectorAll('[' + source + ']').forEach(element => {
        element.setAttribute(target, translate(element.getAttribute(source)));
      });
    });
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
    applyDocument();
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
    formatNumber,
    applyDocument
  });

  root.SchoolGradebookI18n = api;
  applyDocument();
})(typeof globalThis !== 'undefined' ? globalThis : this);
