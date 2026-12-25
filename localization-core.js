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

  const STORAGE_PREFIX = 'sgb-language-pack-v1:';
  const ACTIVE_LANGUAGE_KEY = 'sgb-active-language-v1';

  function storageOrThrow(storage) {
    if (!storage || typeof storage.getItem !== 'function' ||
        typeof storage.setItem !== 'function' || typeof storage.removeItem !== 'function') {
      throw new TypeError('Δεν είναι διαθέσιμη η τοπική αποθήκευση γλωσσικών πακέτων.');
    }
    return storage;
  }

  function installPack(pack, storage, options = {}) {
    storageOrThrow(storage);
    const result = validatePack(pack, options);
    if (!result.valid) throw new Error('Το γλωσσικό πακέτο απορρίφθηκε: ' + result.errors.join(' '));
    const safePack = JSON.parse(JSON.stringify(pack));
    storage.setItem(STORAGE_PREFIX + safePack.id, JSON.stringify(safePack));
    return { id: safePack.id, name: safePack.name, version: safePack.version, bytes: result.bytes };
  }

  function getPack(id, storage, options = {}) {
    storageOrThrow(storage);
    if (typeof id !== 'string' || !ID_PATTERN.test(id)) return null;
    const raw = storage.getItem(STORAGE_PREFIX + id);
    if (!raw) return null;
    let pack;
    try { pack = JSON.parse(raw); } catch (_) { return null; }
    const result = validatePack(pack, options);
    return result.valid && pack.id === id ? pack : null;
  }

  function listInstalledPacks(storage, options = {}) {
    storageOrThrow(storage);
    const packs = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (!key || !key.startsWith(STORAGE_PREFIX)) continue;
      const id = key.slice(STORAGE_PREFIX.length);
      const pack = getPack(id, storage, options);
      if (pack) packs.push({ id: pack.id, name: pack.name, version: pack.version });
    }
    return packs.sort((a, b) => a.name.localeCompare(b.name));
  }

  function setActiveLanguage(id, storage, options = {}) {
    storageOrThrow(storage);
    if (id === 'el') {
      storage.setItem(ACTIVE_LANGUAGE_KEY, 'el');
      return 'el';
    }
    if (!getPack(id, storage, options)) throw new Error('Το επιλεγμένο γλωσσικό πακέτο δεν είναι εγκατεστημένο ή έγκυρο.');
    storage.setItem(ACTIVE_LANGUAGE_KEY, id);
    return id;
  }

  function getActiveLanguage(storage, options = {}) {
    storageOrThrow(storage);
    const id = storage.getItem(ACTIVE_LANGUAGE_KEY) || 'el';
    if (id === 'el' || getPack(id, storage, options)) return id;
    storage.setItem(ACTIVE_LANGUAGE_KEY, 'el');
    return 'el';
  }

  function removePack(id, storage) {
    storageOrThrow(storage);
    if (typeof id !== 'string' || !ID_PATTERN.test(id) || id === 'el') return false;
    storage.removeItem(STORAGE_PREFIX + id);
    if (storage.getItem(ACTIVE_LANGUAGE_KEY) === id) storage.setItem(ACTIVE_LANGUAGE_KEY, 'el');
    return true;
  }

  function applyTextMessages(rootElement, defaults, pack) {
    if (!rootElement || typeof rootElement.querySelectorAll !== 'function') return;
    const messages = resolveMessages(defaults, pack);
    for (const element of rootElement.querySelectorAll('[data-i18n]')) {
      const key = element.getAttribute('data-i18n');
      // Do not replace nested markup (icons, counters, or accessible labels).\n      if (element.children.length === 0 && Object.prototype.hasOwnProperty.call(messages, key)) element.textContent = messages[key];
    }
  }

  const api = Object.freeze({ validatePack, resolveMessages, applyTextMessages, installPack, getPack, listInstalledPacks, setActiveLanguage, getActiveLanguage, removePack });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.GradebookLocalization = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
