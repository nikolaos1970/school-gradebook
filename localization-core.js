'use strict';
(function (root) {
  const ID_PATTERN = /^[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-[A-Z]{2}|-[0-9]{3})?(?:-[a-zA-Z0-9]{5,8}|-[0-9][a-zA-Z0-9]{3})*$/;
  const FORBIDDEN_KEYS = new Set(['__proto__', 'prototype', 'constructor']);

  function validatePack(pack, options = {}) {
    const errors = [];
    const maxBytes = Number.isFinite(options.maxBytes) ? options.maxBytes : 256 * 1024;
    const compatibility = options.compatibility || 1;
    const supportedKeys = options.supportedKeys ? new Set(options.supportedKeys) : null;

    if (!pack || typeof pack !== 'object' || Array.isArray(pack)) {
      return { valid: false, errors: ['Το πακέτο πρέπει να είναι αντικείμενο JSON.'] };
    }
    let bytes;
    try { bytes = new TextEncoder().encode(JSON.stringify(pack)).length; }
    catch (_) { return { valid: false, errors: ['Το πακέτο δεν μπορεί να κωδικοποιηθεί ως JSON.'] }; }
    if (bytes > maxBytes) errors.push('Το πακέτο υπερβαίνει το επιτρεπόμενο μέγεθος.');

    if (typeof pack.id !== 'string' || !ID_PATTERN.test(pack.id)) errors.push('Μη έγκυρο αναγνωριστικό γλώσσας.');
    if (typeof pack.name !== 'string' || !pack.name.trim() || pack.name.length > 80) errors.push('Μη έγκυρο όνομα γλώσσας.');
    if (!Number.isInteger(pack.version) || pack.version < 1) errors.push('Η έκδοση πακέτου πρέπει να είναι θετικός ακέραιος.');
    if (!Number.isInteger(pack.appCompatibility) || pack.appCompatibility !== compatibility) errors.push('Το πακέτο δεν είναι συμβατό με αυτή την έκδοση του συστήματος μεταφράσεων.');
    if (pack.direction !== 'ltr' && pack.direction !== 'rtl') errors.push('Η κατεύθυνση πρέπει να είναι ltr ή rtl.');
    if (!pack.messages || typeof pack.messages !== 'object' || Array.isArray(pack.messages)) {
      errors.push('Λείπει ο κατάλογος μηνυμάτων.');
    } else {
      for (const [key, value] of Object.entries(pack.messages)) {
        if (FORBIDDEN_KEYS.has(key)) errors.push('Το πακέτο περιέχει μη επιτρεπόμενο κλειδί.');
        if (supportedKeys && !supportedKeys.has(key)) errors.push('Άγνωστο κλειδί μετάφρασης: ' + key);
        if (typeof value !== 'string' || !value.trim() || value.length > 2000) errors.push('Μη έγκυρη τιμή για το κλειδί: ' + key);
      }
    }
    return { valid: errors.length === 0, errors, bytes };
  }

  function resolveMessages(defaults, pack) {
    const resolved = Object.create(null);
    for (const [key, value] of Object.entries(defaults || {})) {
      resolved[key] = typeof pack?.messages?.[key] === 'string' && pack.messages[key].trim()
        ? pack.messages[key]
        : value;
    }
    return resolved;
  }

  function applyTextMessages(rootElement, defaults, pack) {
    if (!rootElement || typeof rootElement.querySelectorAll !== 'function') return;
    const messages = resolveMessages(defaults, pack);
    for (const element of rootElement.querySelectorAll('[data-i18n]')) {
      const key = element.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(messages, key)) element.textContent = messages[key];
    }
  }

  const api = Object.freeze({ validatePack, resolveMessages, applyTextMessages });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.GradebookLocalization = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
