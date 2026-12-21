/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   MedLab Atlas — bilingual layer (fa default, en overlay)
   Loaded after data files and translation overlays, before charts/app/tools.
   ========================================================================== */

(function () {
  'use strict';

  let lang = 'fa';
  try {
    const stored = localStorage.getItem('medlab_lang');
    if (stored === 'en' || stored === 'fa') lang = stored;
  } catch (_) { /* storage unavailable */ }

  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'en' || param === 'fa') {
      lang = param;
      try { localStorage.setItem('medlab_lang', lang); } catch (_) { /* ignore */ }
    }
  } catch (_) { /* URLSearchParams unavailable */ }

  const isEn = lang === 'en';
  window.MEDLAB_LANG = lang;
  document.documentElement.lang = isEn ? 'en' : 'fa';
  document.documentElement.dir = isEn ? 'ltr' : 'rtl';
  document.documentElement.dataset.lang = lang;

  /* ---------- Dataset overlay (applied before app.js renders) ---------- */
  function deepOverlay(target, source) {
    if (!target || !source || typeof target !== 'object' || typeof source !== 'object') return target;
    if (Array.isArray(target) && Array.isArray(source)) {
      source.forEach((value, index) => {
        if (value === undefined || value === null) return;
        if (target[index] && typeof target[index] === 'object' && typeof value === 'object') {
          deepOverlay(target[index], value);
        } else if (typeof value !== 'object') {
          target[index] = value;
        }
      });
      return target;
    }
    Object.entries(source).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      if (value && typeof value === 'object') {
        if (!(key in target) || target[key] === null || typeof target[key] !== 'object') {
          target[key] = Array.isArray(value) ? [] : {};
        }
        deepOverlay(target[key], value);
      } else if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        target[key] = value;
      }
    });
    return target;
  }

  function overlayList(list, map) {
    if (!Array.isArray(list) || !map) return;
    list.forEach((item, index) => {
      const source = Array.isArray(map) ? map[index] : map[item.id];
      if (source) deepOverlay(item, source);
    });
  }

  function overlayMap(map, overlay) {
    if (!map || !overlay) return;
    Object.entries(overlay).forEach(([id, source]) => {
      if (map[id]) deepOverlay(map[id], source);
    });
  }

  function applyEnglishDataset() {
    if (typeof EN_DATA_TESTS !== 'undefined') {
      overlayList(typeof LAB_TESTS !== 'undefined' ? LAB_TESTS : [], EN_DATA_TESTS.tests);
      overlayMap(typeof TEST_AUDIENCE_META !== 'undefined' ? TEST_AUDIENCE_META : {}, EN_DATA_TESTS.meta);
    }
    if (typeof EN_DATA_PACKAGES === 'undefined') return;
    const p = EN_DATA_PACKAGES;
    overlayList(typeof TEST_PACKAGES !== 'undefined' ? TEST_PACKAGES : [], p.packages);
    overlayList(typeof PACKAGE_CATEGORIES !== 'undefined' ? PACKAGE_CATEGORIES : [], p.packageCategories);
    overlayList(typeof PREP_TIMELINE !== 'undefined' ? PREP_TIMELINE : [], p.prepTimeline);
    overlayList(typeof CONDITION_CATEGORIES !== 'undefined' ? CONDITION_CATEGORIES : [], p.conditionCategories);
    overlayList(typeof SPECIAL_CONDITIONS !== 'undefined' ? SPECIAL_CONDITIONS : [], p.specialConditions);
    overlayMap(typeof TEST_SPECIAL_CONDITIONS !== 'undefined' ? TEST_SPECIAL_CONDITIONS : {}, p.testSpecialConditions);
    overlayList(typeof TUBE_GUIDE !== 'undefined' ? TUBE_GUIDE : [], p.tubeGuide);
    overlayList(typeof CHECKUP_PANELS !== 'undefined' ? CHECKUP_PANELS : [], p.checkupPanels);
    overlayList(typeof ORGAN_SYSTEMS !== 'undefined' ? ORGAN_SYSTEMS : [], p.organs);
    overlayList(typeof CATEGORIES !== 'undefined' ? CATEGORIES : [], p.categories);
  }

  if (isEn) applyEnglishDataset();

  /* ---------- UI translation (static HTML + dynamic renders) ---------- */
  const exact = (typeof EN_UI !== 'undefined' && EN_UI) ? EN_UI : {};
  if (!exact['فارسی']) exact['فارسی'] = 'Persian';
  Object.assign(exact, {
    'بر اساس تخصص': 'By specialty',
    'همهٔ حوزه‌ها': 'All specialties',
    'مالک و تولیدکننده': 'OWNED AND PUBLISHED BY',
    'دانشگاه علوم پزشکی تهران': 'Tehran University of Medical Sciences',
    'پژوهشگاه علوم غدد و متابولیسم': 'Endocrinology and Metabolism Research Institute',
    'پژوهشگاه علوم غدد و متابولیسم دانشگاه علوم پزشکی تهران': 'Endocrinology and Metabolism Research Institute, Tehran University of Medical Sciences',
    'دوستدار سالمند': 'Elder-friendly',
    'حالت دوستدار سالمند': 'Elder-friendly mode',
    'دسترسی آسان‌تر:': 'Easier access:',
    'حالت دوستدار سالمند فعال شد: نوشته‌ها بزرگ‌تر و صفحه ساده‌تر شد.': 'Elder-friendly mode on: text is larger and the page is simpler.',
    'حالت دوستدار سالمند خاموش شد.': 'Elder-friendly mode off.',
    'حالت دوستدار سالمند فعال شد': 'Elder-friendly mode on',
    'حالت دوستدار سالمند خاموش شد': 'Elder-friendly mode off'
  });
  const patterns = (typeof EN_UI_PATTERNS !== 'undefined' && Array.isArray(EN_UI_PATTERNS) ? EN_UI_PATTERNS : [])
    .map((item) => {
      try { return { re: new RegExp(item.re), en: item.en }; } catch (_) { return null; }
    })
    .filter(Boolean);

  function translateText(raw) {
    if (typeof raw !== 'string' || !/[\u0600-\u06FF]/.test(raw)) return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;
    let result = null;
    if (Object.prototype.hasOwnProperty.call(exact, trimmed)) {
      result = exact[trimmed];
    } else {
      for (const pattern of patterns) {
        pattern.re.lastIndex = 0;
        if (pattern.re.test(trimmed)) {
          pattern.re.lastIndex = 0;
          result = trimmed.replace(pattern.re, pattern.en);
          break;
        }
      }
    }
    if (result == null) {
      if (/[۰-۹٠-٩٪٫٬]/.test(trimmed)) {
        result = trimmed
          .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
          .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
          .replace(/٫/g, '.')
          .replace(/٬/g, ',')
          .replace(/٪/g, '%');
      } else {
        return raw;
      }
    }
    if (result == null || result === trimmed) return raw;
    return raw.replace(trimmed, result);
  }

  const TRANSLATABLE_ATTRS = ['aria-label', 'title', 'placeholder', 'data-tooltip', 'alt'];
  const SKIP_SELECTOR = 'script, style, noscript, textarea, [data-i18n-skip]';

  function translateElementAttributes(element) {
    if (!element || element.nodeType !== 1) return;
    TRANSLATABLE_ATTRS.forEach((attr) => {
      const value = element.getAttribute(attr);
      if (!value || !/[\u0600-\u06FF]/.test(value)) return;
      const next = translateText(value);
      if (next !== value) element.setAttribute(attr, next);
    });
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      const parent = root.parentElement;
      if (parent && parent.closest(SKIP_SELECTOR)) return;
      const next = translateText(root.nodeValue);
      if (next !== root.nodeValue) root.nodeValue = next;
      return;
    }
    if (root.nodeType === 1) {
      translateElementAttributes(root);
      root.querySelectorAll('[aria-label], [title], [placeholder], [data-tooltip], [alt]').forEach(translateElementAttributes);
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!/[\u0600-\u06FF]/.test(node.nodeValue || '')) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const next = translateText(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    });
  }

  function updateLanguageButtons() {
    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
  }

  function switchLanguage(nextLang) {
    if (nextLang !== 'en' && nextLang !== 'fa') return;
    if (nextLang === lang) return;
    try { localStorage.setItem('medlab_lang', nextLang); } catch (_) { /* ignore */ }
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', nextLang);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (_) { /* ignore */ }
    window.location.reload();
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('[data-set-lang]');
    if (button) switchLanguage(button.dataset.setLang);
  });

  window.MedLabI18N = {
    lang,
    isEn,
    translateText,
    translateDOM: translateTree,
    switchLanguage
  };

  updateLanguageButtons();

  if (!isEn) return;

  translateTree(document.documentElement);

  let pending = new Set();
  let scheduled = false;
  function flushPending() {
    scheduled = false;
    const nodes = Array.from(pending);
    pending.clear();
    nodes.forEach((node) => {
      if (node.isConnected) translateTree(node);
    });
  }
  function schedule(node) {
    if (!node) return;
    pending.add(node);
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(flushPending);
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1 || node.nodeType === 3) schedule(node);
        });
      } else if (mutation.type === 'characterData') {
        schedule(mutation.target);
      } else if (mutation.type === 'attributes') {
        schedule(mutation.target);
      }
    });
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: TRANSLATABLE_ATTRS
  });
})();
