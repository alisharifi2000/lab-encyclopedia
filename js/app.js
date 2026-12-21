/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   Azmayeshnameh / MedLab Atlas — application state, routing and UI
   ========================================================================== */

'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  audience: readStoredAudience(),
  view: 'home',
  selectedTestId: null,
  homeRendered: false,
  plateIndex: 0,
  atlasMode: 'organ',
  activeAtlasKey: null,
  packageCategory: 'all',
  packageVisibleCount: 5,
  conditionCategory: 'all',
  pendingConditionId: null,
  detail: {
    rangeIndex: 0,
    valueStd: null,
    useSI: false
  },
  library: {
    query: '',
    browseMode: 'organ',
    filter: 'all',
    quickFilters: new Set(),
    letter: 'all',
    visibleCount: 6,
    packageId: null
  }
};

let toastTimer = null;
let detailTocObserver = null;

/* ---------- Small utilities ---------- */
function readStoredAudience() {
  try {
    return localStorage.getItem('medlab_aud') === 'pro' ? 'pro' : 'public';
  } catch (_) {
    return 'public';
  }
}

function readStoredElder() {
  try {
    return localStorage.getItem('medlab_elder') === 'on';
  } catch (_) {
    return false;
  }
}

function isElderMode() {
  return document.documentElement.dataset.elder === 'on';
}

function setElderMode(enabled, options = {}) {
  const on = Boolean(enabled);
  document.documentElement.dataset.elder = on ? 'on' : 'off';
  try { localStorage.setItem('medlab_elder', on ? 'on' : 'off'); } catch (_) { /* storage may be blocked */ }
  if (on && state.audience !== 'public') setAudience('public', { announce: false });
  $$('[data-toggle-elder]').forEach((button) => {
    button.setAttribute('aria-pressed', String(on));
  });
  if (options.announce !== false) {
    announce(on
      ? 'حالت دوستدار سالمند فعال شد: نوشته‌ها بزرگ‌تر و صفحه ساده‌تر شد.'
      : 'حالت دوستدار سالمند خاموش شد.');
    showToast(on ? 'حالت دوستدار سالمند فعال شد' : 'حالت دوستدار سالمند خاموش شد');
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function faNum(value) {
  if (window.MEDLAB_LANG === 'en') return String(value ?? '');
  return String(value ?? '').replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

function faDecimal(value) {
  if (window.MEDLAB_LANG === 'en') return String(value ?? '');
  return faNum(String(value).replace('.', '٫'));
}

const PERSIAN_NUMBER_SKIP = [
  'script', 'style', 'noscript', '[lang="en"]',
  '.test-abbr', '.search-option-mark', '.pkg-tag--abbr',
  '.related-link-abbr', '.pkg-test-link small', '.plate-switch button'
].join(', ');

function persianizeText(value) {
  if (window.MEDLAB_LANG === 'en') return String(value ?? '');
  return String(value ?? '')
    .replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)])
    .replace(/([۰-۹])\.(?=[۰-۹])/g, '$1٫')
    .replace(/([۰-۹]),(?=[۰-۹])/g, '$1٬');
}

/* Convert visible ASCII numbers in Persian copy to Persian digits.
   English scientific titles, references, codes and abbreviations are intentionally skipped. */
function persianizeNumbers(root = document.body) {
  if (!root) return;
  if (window.MEDLAB_LANG === 'en') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!/[0-9]/.test(node.nodeValue || '')) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest(PERSIAN_NUMBER_SKIP)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => { node.nodeValue = persianizeText(node.nodeValue); });

  if (typeof root.querySelectorAll === 'function') {
    root.querySelectorAll('[aria-label], [title]').forEach((element) => {
      if (element.closest(PERSIAN_NUMBER_SKIP)) return;
      ['aria-label', 'title'].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (value && /[0-9]/.test(value)) element.setAttribute(attribute, persianizeText(value));
      });
    });
  }
}

function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ۀة]/g, 'ه')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064B-\u065F\u0670\u200c\u200d]/g, ' ')
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function getTest(id) {
  return LAB_TESTS.find((test) => test.id === id);
}

function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id) || CATEGORIES[0];
}

function getMeta(id) {
  return TEST_AUDIENCE_META[id] || {
    public: { simpleDesc: '', whenToSeeDoctor: '', lifestyleTip: '' },
    pro: {
      loinc: '—',
      cpt: '—',
      criticalLow: 'اطلاعات موجود نیست',
      criticalHigh: 'اطلاعات موجود نیست',
      interferences: 'اطلاعات موجود نیست',
      reflex: 'اطلاعات موجود نیست',
      siConvert: null
    }
  };
}

function getSpecial(id) {
  return TEST_SPECIAL_CONDITIONS[id] || {
    fastingShort: 'مطابق نظر پزشک',
    bestTime: 'صبح‌ها ترجیحی',
    keyRestriction: 'فهرست داروهای مصرفی را هنگام پذیرش اعلام کنید.',
    proReject: 'رعایت استاندارد نمونه‌گیری و پایداری نمونه.'
  };
}

function categoryColor(id) {
  return CATEGORY_PALETTE[id] || '#0E7C7B';
}

function categoryMark(categoryId) {
  const icon = CATEGORY_ICON_MAP[categoryId];
  const fallback = '<i aria-hidden="true"></i>';
  const hasSymbol = USE_ORGAN_ICONS && icon && HEALTH_ICON_IDS.has(icon) && document.getElementById(`hi-${icon}`);
  const markup = hasSymbol
    ? `<svg class="organ-icon" aria-hidden="true" focusable="false"><use href="#hi-${icon}"></use></svg>`
    : fallback;
  return `<span class="cat-mark" style="--cat-color:${categoryColor(categoryId)}">${markup}</span>`;
}

function modernBadgeHtml(testId) {
  const method = MODERN_METHODS[testId];
  if (!method) return '';
  return `<span class="method-badge" tabindex="0" role="note" aria-label="${escapeHtml(`روش جدید آزمایش: ${method.tooltip}`)}" data-tooltip="${escapeHtml(method.tooltip)}"><svg class="icon" aria-hidden="true"><use href="#icon-sparkles"></use></svg>روش جدید آزمایش</span>`;
}

function statusLabel(status) {
  if (window.MEDLAB_LANG === 'en') {
    return {
      normal: 'Within reference range',
      borderline: 'Borderline',
      high: 'Above reference range',
      low: 'Below reference range',
      empty: 'Enter a number'
    }[status] || 'Checking';
  }
  return {
    normal: 'در بازهٔ مرجع',
    borderline: 'در ناحیهٔ مرزی',
    high: 'بالاتر از بازهٔ مرجع',
    low: 'پایین‌تر از بازهٔ مرجع',
    empty: 'عددی وارد کنید'
  }[status] || 'در حال بررسی';
}

function statusDetail(status, audience) {
  if (window.MEDLAB_LANG === 'en') {
    const baseEn = {
      normal: 'This result is within the reference range for this group; final interpretation depends on clinical context and the doctor’s assessment.',
      borderline: 'The result is slightly above the reference range. Discuss follow-up, trends or repeating the test with your doctor.',
      high: 'The result is above the reference range. This finding is not a diagnosis; discuss the cause and next steps with your doctor.',
      low: 'The result is below the reference range. This finding is not a diagnosis; discuss the cause and next steps with your doctor.',
      empty: 'Enter a valid number or move the slider to see where the result falls in the reference range.'
    }[status] || '';
    if (audience === 'pro' && status !== 'empty') {
      return `${baseEn} For critical values and interferences, see the “Technical details” card.`;
    }
    return baseEn;
  }
  const base = {
    normal: 'این نتیجه در محدودهٔ مرجع این گروه است؛ تفسیر نهایی به زمینهٔ بالینی و نظر پزشک بستگی دارد.',
    borderline: 'نتیجه کمی بالاتر از بازهٔ مرجع است. برای تصمیم‌گیری، بررسی روند یا تکرار آزمایش با پزشک مفید است.',
    high: 'نتیجه بالاتر از بازهٔ مرجع است. این یافته تشخیص نیست؛ دربارهٔ علت و اقدام بعدی با پزشک صحبت کنید.',
    low: 'نتیجه پایین‌تر از بازهٔ مرجع است. این یافته تشخیص نیست؛ دربارهٔ علت و اقدام بعدی با پزشک صحبت کنید.',
    empty: 'یک عدد معتبر وارد کنید یا اسلایدر را حرکت دهید تا جایگاه نتیجه در بازهٔ مرجع دیده شود.'
  }[status] || '';
  if (audience === 'pro' && status !== 'empty') {
    return `${base} برای مقادیر بحرانی و تداخل‌ها، کارت «جزئیات تخصصی» را ببینید.`;
  }
  return base;
}

function statusIcon(status) {
  if (status === 'normal') return 'check';
  if (status === 'borderline' || status === 'high' || status === 'low') return 'info';
  return 'info';
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2800);
}

function announce(message) {
  const region = $('#srAnnouncer');
  if (!region) return;
  region.textContent = '';
  window.setTimeout(() => { region.textContent = message; }, 40);
}

function scrollToSection(sectionId) {
  if (sectionId === 'home' || !sectionId) {
    window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
    return;
  }
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: reducedMotionQuery.matches ? 'auto' : 'smooth', block: 'start' });
  }
}

/* ---------- Search index ---------- */
let searchIndexCache = null;

function buildSearchIndex() {
  if (searchIndexCache) return searchIndexCache;
  const items = [];

  LAB_TESTS.forEach((test) => {
    const category = getCategory(test.category);
    const meta = getMeta(test.id);
    items.push({
      type: 'test',
      id: test.id,
      title: test.nameFa,
      subtitle: `${test.abbr} · ${test.nameEn}`,
      abbr: test.abbr,
      group: SEARCH_GROUPS.test,
      haystack: normalizeText([
        test.nameFa, test.nameEn, test.abbr, test.code, test.primaryParam,
        category.name, category.en, test.shortSummary, meta.public.simpleDesc,
        meta.public.whenToSeeDoctor, meta.pro.loinc, TEST_SEARCH_ALIASES[test.id]
      ].join(' '))
    });
  });

  TEST_PACKAGES.forEach((pkg) => {
    items.push({
      type: 'package',
      id: pkg.id,
      title: pkg.title,
      subtitle: pkg.enTitle,
      abbr: pkg.badge,
      group: SEARCH_GROUPS.package,
      haystack: normalizeText([
        pkg.title, pkg.enTitle, pkg.badge, pkg.category, pkg.public.whoNeeds,
        pkg.public.prepSummary, pkg.pro.clinicalIndication, PACKAGE_SEARCH_ALIASES[pkg.id],
        pkg.tests.map((id) => getTest(id)?.nameFa || '').join(' ')
      ].join(' '))
    });
  });

  SPECIAL_CONDITIONS.forEach((condition) => {
    items.push({
      type: 'condition',
      id: condition.id,
      title: condition.title,
      subtitle: condition.enTitle,
      abbr: condition.severity,
      group: SEARCH_GROUPS.condition,
      haystack: normalizeText([
        condition.title, condition.enTitle, condition.severity,
        condition.public.summary, condition.public.whyMatters,
        condition.pro.mechanism, condition.pro.clsiRef
      ].join(' '))
    });
  });

  searchIndexCache = items;
  return items;
}

function searchAll(query) {
  const normalized = normalizeText(query);
  if (!normalized) return [];
  const tokens = normalized.split(' ').filter(Boolean);
  return buildSearchIndex()
    .map((item) => {
      if (!tokens.every((token) => item.haystack.includes(token))) return null;
      const title = normalizeText(item.title);
      const abbr = normalizeText(item.abbr || '');
      let score = 0;
      if (title === normalized || abbr === normalized) score += 100;
      if (title.startsWith(normalized) || abbr.startsWith(normalized)) score += 40;
      if (title.includes(normalized)) score += 25;
      if (abbr.includes(normalized)) score += 20;
      tokens.forEach((token) => {
        if (title.split(' ').some((word) => word.startsWith(token))) score += 8;
        if (item.haystack.includes(token)) score += 2;
      });
      score += item.type === 'test' ? 3 : item.type === 'package' ? 2 : 1;
      return { ...item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}

function defaultSearchResults() {
  const ids = ['cbc', 'fbs', 'hba1c', 'tsh', 'fatty-liver', 'routine-checkup'];
  return ids.map((id) => {
    const test = getTest(id);
    if (test) {
      return {
        type: 'test', id: test.id, title: test.nameFa,
        subtitle: `${test.abbr} · ${test.nameEn}`, abbr: test.abbr, group: SEARCH_GROUPS.test
      };
    }
    const pkg = TEST_PACKAGES.find((item) => item.id === id);
    return {
      type: 'package', id: pkg.id, title: pkg.title, subtitle: pkg.enTitle,
      abbr: pkg.badge, group: SEARCH_GROUPS.package
    };
  });
}

function searchOptionHtml(item, index, prefix) {
  const mark = item.type === 'test'
    ? escapeHtml(item.abbr)
    : `<svg class="icon" aria-hidden="true"><use href="#icon-${item.type === 'package' ? 'book' : 'clock'}"></use></svg>`;
  const metaDir = item.type === 'test' ? ' dir="ltr"' : '';
  return `<li class="search-option" id="${prefix}-opt-${index}" role="option" aria-selected="false" data-search-index="${index}">
    <span class="search-option-mark">${mark}</span>
    <span class="search-option-text">
      <span class="search-option-title">${escapeHtml(item.title)}</span>
      <span class="search-option-meta"${metaDir}>${escapeHtml(item.subtitle)}</span>
    </span>
    <span class="search-option-group">${escapeHtml(item.group)}</span>
  </li>`;
}

/* ---------- Audience ---------- */
function setAudience(mode, options = {}) {
  const next = mode === 'pro' ? 'pro' : 'public';
  const changed = state.audience !== next;
  state.audience = next;
  document.documentElement.dataset.aud = next;
  try { localStorage.setItem('medlab_aud', next); } catch (_) { /* storage may be blocked */ }

  $$('[data-set-aud]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.setAud === next));
  });
  updateAudienceFlag();

  if (state.view === 'detail' && state.selectedTestId) {
    renderDetail(getTest(state.selectedTestId));
  } else {
    renderPackages();
    renderPrepTimeline();
    renderConditions();
    renderLibrary();
  }

  if (changed && options.announce !== false) {
    const message = next === 'pro'
      ? 'نمای متخصص فعال شد: کدها، مقادیر بحرانی و تداخل‌ها نمایش داده می‌شوند.'
      : 'نمای عمومی فعال شد: توضیح‌ها ساده‌تر و کاربردی‌تر شدند.';
    announce(message);
    showToast(next === 'pro' ? 'نمای متخصص فعال شد' : 'نمای عمومی فعال شد');
  }
}

function updateAudienceFlag() {
  const flag = $('#audienceFlagText');
  if (!flag) return;
  flag.textContent = state.audience === 'pro'
    ? 'نمای تخصصی · داده‌های بالینی'
    : 'نمای عمومی · زبان ساده';
}

/* ---------- Hero plate ---------- */
function renderHeroPlate() {
  const sample = PLATE_SAMPLES[state.plateIndex] || PLATE_SAMPLES[0];
  const test = getTest(sample.testId);
  if (!test) return;
  const range = test.ranges[sample.rangeIdx] || test.ranges[0];
  const status = Charts.getStatus(range, sample.value);

  $$('[data-plate-index]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.plateIndex) === state.plateIndex));
  });

  const valueEl = $('#plateValue');
  if (valueEl) valueEl.innerHTML = `${escapeHtml(Charts.formatNumber(sample.value))}<span>${escapeHtml(test.unit)}</span>`;
  const statusMark = $('#plateStatusMark');
  if (statusMark) statusMark.className = `status-mark status-mark--${status}`;
  const verdict = $('#plateVerdict');
  if (verdict) verdict.textContent = statusLabel(status);
  const param = $('#plateParam');
  if (param) param.textContent = test.primaryParam || test.nameFa;
  const rangeEl = $('#plateRange');
  if (rangeEl) rangeEl.textContent = range.normalText;
  const note = $('#plateNote');
  if (note) note.textContent = PLATE_NOTES[sample.testId] || test.shortSummary;

  Charts.renderPlateAxis(
    $('#plateAxis'),
    range,
    sample.value,
    `نمودار شماتیک بازهٔ مرجع ${test.primaryParam}: مقدار نمایشی ${Charts.formatNumber(sample.value)} ${test.unit}، ${statusLabel(status)}`
  );
  persianizeNumbers($('#plateReadout'));
}

/* ---------- Atlas data and list ---------- */
function getAtlasItems(mode = state.atlasMode) {
  if (mode === 'organ') {
    return ORGAN_SYSTEMS.map((organ, index) => ({
      key: organ.id,
      name: organ.name,
      en: organ.en,
      shortName: ORGAN_SHORT_LABELS[organ.id] || organ.name,
      count: (ORGAN_TEST_IDS[organ.id] || []).length,
      color: categoryColor(organ.categories[0]),
      number: faNum(index + 1)
    }));
  }
  if (mode === 'specialty') {
    const en = window.MEDLAB_LANG === 'en';
    return SPECIALTY_CATEGORIES.map((specialty, index) => ({
      key: specialty.id,
      name: en ? specialty.en : specialty.name,
      en: specialty.en,
      shortName: en ? specialty.en : specialty.name,
      count: (SPECIALTY_TEST_IDS[specialty.id] || []).length,
      color: specialty.color,
      number: faNum(index + 1)
    }));
  }
  return CATEGORIES.map((category, index) => ({
    key: category.id,
    name: category.name,
    en: CATEGORY_EN[category.id] || category.en,
    shortName: category.name,
    count: LAB_TESTS.filter((test) => test.category === category.id).length,
    color: categoryColor(category.id),
    number: faNum(index + 1)
  }));
}

function atlasActiveKey() {
  return state.library.browseMode === state.atlasMode ? state.library.filter : 'all';
}

function highlightAtlas(key) {
  const items = getAtlasItems();
  const item = items.find((entry) => entry.key === key);
  $$('.atlas-item').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.atlasKey === key);
  });
  $$('.atlas-svg .hotspot-link, .atlas-svg .type-arc-link').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.key === key);
  });
  const hint = $('#atlasHint');
  if (hint) {
    hint.textContent = item
      ? `${item.name} — ${faNum(item.count)} آزمایش مرتبط`
      : 'یک نقطه یا یک ردیف را انتخاب کنید.';
  }
}

function selectAtlasKey(key, mode = state.atlasMode, options = {}) {
  state.atlasMode = mode === 'organ' ? 'organ' : 'type';
  state.library.browseMode = state.atlasMode;
  state.library.filter = key;
  state.activeAtlasKey = key;
  state.library.visibleCount = 6;
  if (options.fresh !== false) {
    state.library.query = '';
    state.library.letter = 'all';
    state.library.quickFilters.clear();
    state.library.packageId = null;
  }
  renderAtlas();
  renderLibrary();
  if (options.scroll !== false) {
    if (location.hash === '#tests') route();
    else location.hash = '#tests';
  }
}

function renderAtlasList(items) {
  const list = $('#atlasList');
  if (!list) return;
  const active = atlasActiveKey();
  list.innerHTML = items.map((item) => `
    <li>
      <button type="button" class="atlas-item${item.key === active ? ' is-active' : ''}" data-atlas-key="${escapeHtml(item.key)}" aria-label="نمایش آزمایش‌های ${escapeHtml(item.name)}">
        <span class="atlas-item-num">${item.number}</span>
        <span class="atlas-item-text">
          <span class="atlas-item-name">${escapeHtml(item.name)}</span>
          <span class="atlas-item-en" lang="en">${escapeHtml(item.en)}</span>
        </span>
        <span class="atlas-item-count">${faNum(item.count)} آزمایش</span>
      </button>
    </li>
  `).join('');

  $$('.atlas-item', list).forEach((button) => {
    button.addEventListener('mouseenter', () => highlightAtlas(button.dataset.atlasKey));
    button.addEventListener('focus', () => highlightAtlas(button.dataset.atlasKey));
    button.addEventListener('mouseleave', () => highlightAtlas(atlasActiveKey() === 'all' ? '' : atlasActiveKey()));
    button.addEventListener('blur', () => highlightAtlas(atlasActiveKey() === 'all' ? '' : atlasActiveKey()));
    button.addEventListener('click', () => selectAtlasKey(button.dataset.atlasKey, state.atlasMode));
  });
}

function renderBodyMap(items, activeKey) {
  const stage = $('#bodyMap');
  if (!stage) return;
  if (!window.d3) {
    stage.innerHTML = '<div class="chart-fallback">نقشهٔ تعاملی در دسترس نیست؛ از فهرست کنار آن استفاده کنید.</div>';
    return;
  }
  const d3 = window.d3;
  stage.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'anatomy-wrap';
  const figure = document.createElement('img');
  figure.className = 'anatomy-figure';
  figure.src = 'assets/anatomy-body.svg';
  figure.alt = '';
  figure.decoding = 'async';
  wrap.appendChild(figure);
  stage.appendChild(wrap);

  const svg = d3.select(wrap)
    .append('svg')
    .attr('viewBox', '0 0 560 920')
    .attr('class', 'atlas-svg anatomy-overlay')
    .attr('role', 'group')
    .attr('aria-label', 'نقشهٔ تعاملی بدن با اندام‌های داخلی و هشت نقطه برای مرور آزمایش‌ها');
  svg.append('title').text('نقشهٔ تعاملی بدن با اندام‌های داخلی و هشت نقطه برای مرور آزمایش‌ها');

  const positions = {
    blood: [132, 218, 178, 246],
    heart: [398, 205, 304, 226],
    metabolic: [145, 304, 238, 286],
    hormone: [394, 112, 280, 112],
    vitamins: [405, 658, 326, 640],
    immune: [418, 302, 337, 288],
    kidney: [424, 362, 330, 330],
    clot: [404, 808, 328, 790]
  };

  items.forEach((item) => {
    const pos = positions[item.key];
    if (!pos) return;
    const link = svg.append('a')
      .attr('class', `hotspot-link${item.key === activeKey ? ' is-active' : ''}`)
      .attr('href', '#tests')
      .attr('data-key', item.key)
      .attr('aria-label', `${item.name}، ${item.count} آزمایش`)
      .on('click', (event) => {
        event.preventDefault();
        selectAtlasKey(item.key, 'organ');
      })
      .on('mouseenter', () => highlightAtlas(item.key))
      .on('mouseleave', () => highlightAtlas(atlasActiveKey() === 'all' ? '' : atlasActiveKey()))
      .on('focus', () => highlightAtlas(item.key))
      .on('blur', () => highlightAtlas(atlasActiveKey() === 'all' ? '' : atlasActiveKey()));

    const g = link.append('g').attr('transform', `translate(${pos[0]},${pos[1]})`);
    g.append('line')
      .attr('class', 'hotspot-leader')
      .attr('x1', 0).attr('y1', 0)
      .attr('x2', pos[2] - pos[0]).attr('y2', pos[3] - pos[1]);
    g.append('circle')
      .attr('class', 'hotspot-target')
      .attr('cx', pos[2] - pos[0]).attr('cy', pos[3] - pos[1]).attr('r', 4.2);
    g.append('circle').attr('class', 'hotspot-hit').attr('r', 27).attr('fill', 'transparent');
    g.append('circle').attr('class', 'hotspot-pulse').attr('r', 21);
    g.append('circle').attr('class', 'hotspot-ring').attr('r', 17);
    g.append('text').attr('class', 'hotspot-number').attr('text-anchor', 'middle').attr('dy', '0.35em').text(item.number);
  });
}

function renderTypeMap(items, activeKey) {
  const stage = $('#bodyMap');
  if (!stage) return;
  if (!window.d3) {
    stage.innerHTML = '<div class="chart-fallback">نمودار تعاملی در دسترس نیست؛ از فهرست کنار آن استفاده کنید.</div>';
    return;
  }
  const d3 = window.d3;
  stage.innerHTML = '';
  const width = 420;
  const height = 500;
  const cx = 210;
  const cy = 242;
  const inner = 88;
  const outer = 162;

  const svg = d3.select(stage)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('class', 'atlas-svg')
    .attr('role', 'group')
    .attr('aria-label', 'نمودار حلقه‌ای هشت نوع آزمایش با تعداد آزمایش‌های هر نوع');
  svg.append('title').text('نمودار حلقه‌ای هشت نوع آزمایش با تعداد آزمایش‌های هر نوع');

  svg.append('circle').attr('class', 'type-ring').attr('cx', cx).attr('cy', cy).attr('r', outer + 17);
  svg.append('circle').attr('class', 'type-ring type-ring--dash').attr('cx', cx).attr('cy', cy).attr('r', inner - 18);
  svg.append('line').attr('class', 'grid-line').attr('x1', cx).attr('x2', cx).attr('y1', 28).attr('y2', height - 28);
  svg.append('line').attr('class', 'grid-line').attr('x1', 28).attr('x2', width - 28).attr('y1', cy).attr('y2', cy);

  const total = d3.sum(items, (item) => item.count);
  const pie = d3.pie().value((item) => item.count).sort(null).padAngle(0.014);
  const arcs = pie(items);
  const arc = d3.arc().innerRadius(inner).outerRadius(outer).cornerRadius(4);
  const arcLayer = svg.append('g').attr('transform', `translate(${cx},${cy})`);

  items.forEach((item, index) => {
    const pathData = arc(arcs[index]);
    const link = arcLayer.append('a')
      .attr('class', 'type-arc-link')
      .attr('href', '#tests')
      .attr('data-key', item.key)
      .attr('aria-label', `${item.name}، ${item.count} آزمایش`)
      .on('click', (event) => {
        event.preventDefault();
        selectAtlasKey(item.key, 'type');
      })
      .on('mouseenter', () => highlightAtlas(item.key))
      .on('mouseleave', () => highlightAtlas(atlasActiveKey() === 'all' ? '' : atlasActiveKey()))
      .on('focus', () => highlightAtlas(item.key))
      .on('blur', () => highlightAtlas(atlasActiveKey() === 'all' ? '' : atlasActiveKey()));

    link.append('path')
      .attr('class', `type-arc${item.key === activeKey ? ' is-active' : ''}`)
      .attr('d', pathData)
      .attr('fill', item.color);

    const centroid = arc.centroid(arcs[index]);
    link.append('text')
      .attr('class', 'type-count')
      .attr('x', centroid[0])
      .attr('y', centroid[1] + 5)
      .text(faNum(item.count));
  });

  svg.append('text').attr('class', 'type-center-title').attr('x', cx).attr('y', cy - 4).text(`${faNum(total)} آزمایش`);
  svg.append('text').attr('class', 'type-center-sub').attr('x', cx).attr('y', cy + 20).text('۸ نوع · ۱۸ آزمایش');
}

function renderAtlas() {
  const items = getAtlasItems();
  const active = atlasActiveKey();
  renderAtlasList(items);
  if (state.atlasMode === 'organ') renderBodyMap(items, active);
  else renderTypeMap(items, active);
  const fig = $('#atlasFigLabel');
  if (fig) fig.textContent = state.atlasMode === 'organ' ? 'ANTERIOR VIEW' : 'RADIAL INDEX';
  highlightAtlas(active === 'all' ? '' : active);
  $$('[data-atlas-mode]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.atlasMode === state.atlasMode));
  });
  $$('[data-browse-mode]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.browseMode === state.library.browseMode));
  });
  persianizeNumbers($('#atlas'));
}

function setAtlasMode(mode) {
  const next = mode === 'organ' ? 'organ' : 'type';
  state.atlasMode = next;
  state.library.browseMode = next;
  state.library.filter = 'all';
  state.library.visibleCount = 6;
  state.activeAtlasKey = null;
  renderAtlas();
  renderLibrary();
}

function setLibraryBrowseMode(mode) {
  const next = mode === 'organ' ? 'organ' : mode === 'specialty' ? 'specialty' : 'type';
  state.library.browseMode = next;
  state.library.filter = 'all';
  state.library.visibleCount = 6;
  state.activeAtlasKey = null;
  if (next !== 'specialty') state.atlasMode = next;
  renderAtlas();
  renderLibrary();
}

/* ---------- Library ---------- */
function getFilteredTests() {
  const { query, browseMode, filter, quickFilters, letter, packageId } = state.library;
  const normalized = normalizeText(query);
  const tokens = normalized ? normalized.split(' ').filter(Boolean) : [];
  const pkg = packageId ? TEST_PACKAGES.find((item) => item.id === packageId) : null;

  return LAB_TESTS
    .filter((test) => {
      if (pkg && !pkg.tests.includes(test.id)) return false;
      if (filter !== 'all') {
        if (browseMode === 'organ') {
          if (!(ORGAN_TEST_IDS[filter] || []).includes(test.id)) return false;
        } else if (browseMode === 'specialty') {
          if (!(SPECIALTY_TEST_IDS[filter] || []).includes(test.id)) return false;
        } else if (test.category !== filter) {
          return false;
        }
      }
      if (quickFilters.has('popular') && !test.popular) return false;
      if (quickFilters.has('fasting') && !test.fasting.required) return false;
      if (quickFilters.has('urgent') && !test.urgent) return false;
      if (letter !== 'all' && test.abbr[0].toUpperCase() !== letter) return false;
      if (tokens.length) {
        const meta = getMeta(test.id);
        const category = getCategory(test.category);
        const specialties = SPECIALTY_CATEGORIES
          .filter((specialty) => specialty.tests.includes(test.id))
          .map((specialty) => `${specialty.name} ${specialty.en}`)
          .join(' ');
        const haystack = normalizeText([
          test.nameFa, test.nameEn, test.abbr, test.code, test.primaryParam,
          category.name, category.en, specialties, test.shortSummary, meta.public.simpleDesc,
          meta.pro.loinc, TEST_SEARCH_ALIASES[test.id]
        ].join(' '));
        if (!tokens.every((token) => haystack.includes(token))) return false;
      }
      return true;
    })
    .sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
}

function renderLibraryFilters() {
  const container = $('#libraryFilters');
  if (!container) return;
  const items = getAtlasItems(state.library.browseMode);
  const active = state.library.filter;
  const allLabel = state.library.browseMode === 'organ'
    ? 'همهٔ اندام‌ها'
    : state.library.browseMode === 'specialty'
      ? 'همهٔ حوزه‌ها'
      : 'همهٔ نوع‌ها';
  container.innerHTML = `
    <button type="button" class="filter-chip" data-filter-key="all" aria-pressed="${active === 'all'}">${allLabel}</button>
    ${items.map((item) => `<button type="button" class="filter-chip" data-filter-key="${escapeHtml(item.key)}" aria-pressed="${active === item.key}">${escapeHtml(item.name)} <span aria-hidden="true">· ${faNum(item.count)}</span></button>`).join('')}
  `;
}

function renderAzBar() {
  const container = $('#azBar');
  if (!container) return;
  const available = new Set(LAB_TESTS.map((test) => test.abbr[0].toUpperCase()));
  const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
  container.innerHTML = letters.map((letter) => {
    const value = letter === 'ALL' ? 'all' : letter;
    const enabled = letter === 'ALL' || available.has(letter);
    return `<button type="button" class="az-btn" data-az="${value}" aria-pressed="${state.library.letter === value}" aria-label="${letter === 'ALL' ? 'همهٔ حروف' : `حرف ${letter}`}" ${enabled ? '' : 'disabled'}>${letter === 'ALL' ? 'همه' : letter}</button>`;
  }).join('');
}

function testCardHtml(test) {
  const meta = getMeta(test.id);
  const category = getCategory(test.category);
  const range = test.ranges[0];
  const isPro = state.audience === 'pro';
  const summary = isPro ? test.shortSummary : meta.public.simpleDesc;
  const fastingLabel = test.fasting.required ? `ناشتایی ${test.fasting.hours}` : 'بدون ناشتایی';
  const tubeLabel = test.specimen.tubeName.split('(')[0].trim();
  const criticalValue = meta.pro.criticalHigh && meta.pro.criticalHigh !== 'ندارد' ? escapeHtml(meta.pro.criticalHigh) : '';
  const badge = modernBadgeHtml(test.id);
  const tags = [
    isPro ? badge : '',
    isPro ? `<span class="tc-loinc" lang="en">LOINC ${escapeHtml(meta.pro.loinc)}</span>` : ''
  ].filter(Boolean);

  return `
    <article class="test-card" style="--cat-color:${categoryColor(test.category)}" data-test-id="${escapeHtml(test.id)}">
      <a class="test-card-link" href="#test/${escapeHtml(test.id)}" aria-label="خواندن برگهٔ آزمایش ${escapeHtml(test.abbr)} — ${escapeHtml(test.nameFa)}">
        <div class="test-card-top tc-head">
          <span class="test-abbr" lang="en">${escapeHtml(test.abbr)}</span>
          ${isPro ? '' : badge}
          <span class="test-cat">${categoryMark(test.category)}${escapeHtml(category.name)}</span>
        </div>
        <div class="tc-title">
          <h3 title="${escapeHtml(test.nameFa)}">${escapeHtml(test.nameFa)}</h3>
          <p class="test-en" lang="en" title="${escapeHtml(test.nameEn)}">${escapeHtml(test.nameEn)}</p>
        </div>
        <p class="test-summary tc-summary">${escapeHtml(summary)}</p>
        <div class="test-range tc-range">
          <div class="test-range-head">
            <span title="${escapeHtml(test.primaryParam)}">${escapeHtml(test.primaryParam)}</span>
            <strong dir="ltr">${escapeHtml(range.normalText)}</strong>
          </div>
          <div class="range-glyph" data-range-test="${escapeHtml(test.id)}"></div>
          ${criticalValue ? `<div class="test-pro-fact aud-pro-only" title="${criticalValue}"><strong>بحرانی:</strong><span>${criticalValue}</span></div>` : ''}
        </div>
        ${tags.length ? `<div class="tc-tags">${tags.join('')}</div>` : ''}
        <div class="test-card-foot tc-foot">
          <div class="tc-meta">
            <span class="meta-tag"><svg class="icon" aria-hidden="true"><use href="#icon-clock"></use></svg>${escapeHtml(fastingLabel)}</span>
            <span class="meta-tag"><span class="legend-swatch" style="--legend-color:${escapeHtml(test.specimen.tubeHex)}" aria-hidden="true"></span>${escapeHtml(tubeLabel)}</span>
            <span class="meta-tag"><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>${escapeHtml(test.specimen.turnaround)}</span>
          </div>
          <span class="test-open">خواندن برگه <svg class="icon" aria-hidden="true"><use href="#icon-arrow-left"></use></svg></span>
        </div>
      </a>
    </article>
  `;
}

function renderLibrary() {
  const list = getFilteredTests();
  const shown = list.slice(0, state.library.visibleCount);
  const grid = $('#testsGrid');
  const countEl = $('#libraryCount');
  const empty = $('#emptyTests');
  const moreBtn = $('#loadMoreTests');
  const clearBtn = $('#clearFiltersBtn');
  const input = $('#librarySearchInput');

  if (input && document.activeElement !== input) input.value = state.library.query;

  $$('[data-quick-filter]').forEach((button) => {
    button.setAttribute('aria-pressed', String(state.library.quickFilters.has(button.dataset.quickFilter)));
  });
  $$('[data-browse-mode]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.browseMode === state.library.browseMode));
  });
  $$('[data-atlas-mode]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.atlasMode === state.atlasMode));
  });

  renderLibraryFilters();
  renderAzBar();

  const pkg = state.library.packageId
    ? TEST_PACKAGES.find((item) => item.id === state.library.packageId)
    : null;
  const hasFilter = Boolean(
    state.library.query.trim() ||
    state.library.filter !== 'all' ||
    state.library.quickFilters.size ||
    state.library.letter !== 'all' ||
    state.library.packageId
  );
  if (clearBtn) clearBtn.hidden = !hasFilter;

  if (countEl) {
    let contextPrefix = '';
    if (pkg) {
      contextPrefix = `آزمایش‌های پکیج «${escapeHtml(pkg.title)}»: `;
    } else {
      const parts = [];
      if (state.library.query.trim()) parts.push(`جست‌وجو برای «${escapeHtml(state.library.query.trim())}»`);
      if (state.library.filter !== 'all') {
        const activeItem = getAtlasItems(state.library.browseMode).find((item) => item.key === state.library.filter);
        if (activeItem) parts.push(`فیلتر ${escapeHtml(activeItem.name)}`);
      }
      if (parts.length) contextPrefix = `${parts.join(' · ')} · `;
    }
    countEl.innerHTML = list.length
      ? `${contextPrefix}نمایش <strong>${faNum(shown.length)}</strong> از <strong>${faNum(list.length)}</strong> آزمایش`
      : `${contextPrefix}آزمایشی با این فیلترها پیدا نشد`;
  }
  if (empty) empty.hidden = list.length > 0;
  if (grid) {
    grid.hidden = list.length === 0;
    grid.innerHTML = shown.map(testCardHtml).join('');
    $$('.range-glyph', grid).forEach((glyph) => {
      const test = getTest(glyph.dataset.rangeTest);
      if (test) Charts.renderRangeGlyph(glyph, test.ranges[0]);
    });
  }
  if (moreBtn) {
    moreBtn.hidden = list.length <= state.library.visibleCount;
    const remaining = Math.max(0, list.length - state.library.visibleCount);
    moreBtn.textContent = remaining > 6
      ? `نمایش ۶ آزمایش بعدی (${faNum(remaining)} باقی‌مانده)`
      : `نمایش ${faNum(remaining)} آزمایش بعدی`;
  }
  persianizeNumbers($('#tests'));
}

function clearPackageContext() {
  state.library.packageId = null;
}

function resetLibraryFilters(options = {}) {
  state.library.query = '';
  state.library.filter = 'all';
  state.library.quickFilters.clear();
  state.library.letter = 'all';
  state.library.visibleCount = 6;
  state.library.packageId = null;
  state.activeAtlasKey = null;
  if (options.keepMode !== true) {
    // Keep the current browse mode: clearing filters should not surprise the user.
  }
  const input = $('#librarySearchInput');
  if (input) input.value = '';
  renderAtlas();
  renderLibrary();
}

function applyLibraryFilter(key, mode, options = {}) {
  const nextMode = mode === 'organ' ? 'organ' : mode === 'specialty' ? 'specialty' : 'type';
  state.library.browseMode = nextMode;
  if (nextMode !== 'specialty') state.atlasMode = nextMode;
  state.library.filter = key;
  state.activeAtlasKey = key;
  state.library.visibleCount = 6;
  if (options.fresh) {
    state.library.query = '';
    state.library.letter = 'all';
    state.library.quickFilters.clear();
    state.library.packageId = null;
    const input = $('#librarySearchInput');
    if (input) input.value = '';
  }
  renderAtlas();
  renderLibrary();
  if (options.scroll !== false) {
    if (location.hash === '#tests') route();
    else location.hash = '#tests';
  }
}

function applyPackageTests(packageId) {
  const pkg = TEST_PACKAGES.find((item) => item.id === packageId);
  if (!pkg) return;
  state.library.query = '';
  state.library.browseMode = 'type';
  state.library.filter = 'all';
  state.library.quickFilters.clear();
  state.library.letter = 'all';
  state.library.visibleCount = 6;
  state.library.packageId = packageId;
  state.atlasMode = 'type';
  state.activeAtlasKey = null;
  const input = $('#librarySearchInput');
  if (input) input.value = '';
  if ($('#packageDialog')?.open) $('#packageDialog').close();
  renderAtlas();
  renderLibrary();
  if (location.hash === '#tests') route();
  else location.hash = '#tests';
}

/* ---------- Packages ---------- */
const PACKAGE_CATEGORY_COLORS = {
  checkup: 'var(--c-blue-900)',
  metabolic: 'var(--c-teal-700)',
  blood: 'var(--c-red-700)',
  hormone: 'var(--c-magenta-700)'
};

function packageColor(pkg) {
  return PACKAGE_CATEGORY_COLORS[pkg.category] || 'var(--c-teal-700)';
}

function renderPackageFilters() {
  const container = $('#packageFilters');
  if (!container) return;
  container.innerHTML = PACKAGE_CATEGORIES.map((category) => {
    const count = category.id === 'all'
      ? TEST_PACKAGES.length
      : TEST_PACKAGES.filter((pkg) => pkg.category === category.id).length;
    return `<button type="button" class="chip" data-package-category="${escapeHtml(category.id)}" aria-pressed="${state.packageCategory === category.id}">${escapeHtml(category.name)} <span aria-hidden="true">· ${faNum(count)}</span></button>`;
  }).join('');
}

function renderPackages() {
  renderPackageFilters();
  const container = $('#packagesList');
  if (!container) return;
  const list = TEST_PACKAGES.filter((pkg) => state.packageCategory === 'all' || pkg.category === state.packageCategory);
  const visible = list.slice(0, state.packageVisibleCount);
  const isPro = state.audience === 'pro';
  container.innerHTML = visible.map((pkg, index) => {
    const tests = pkg.tests.map((id) => getTest(id)).filter(Boolean);
    const shownTests = tests.slice(0, 4);
    const rest = tests.length - shownTests.length;
    const summary = isPro ? pkg.pro.clinicalIndication : pkg.public.whoNeeds;
    const fasting = pkg.fasting.required ? pkg.fasting.hours : 'بدون نیاز به ناشتایی';
    const moreLabel = pkg.extraMarkers && pkg.extraMarkers.length ? `+ ${faNum(pkg.extraMarkers.length)} مورد تکمیلی` : '';
    return `
      <article class="package-row" style="--pkg-color:${packageColor(pkg)}" data-package-id="${escapeHtml(pkg.id)}">
        <span class="pkg-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <span class="pkg-icon" aria-hidden="true">${pkg.svg}</span>
        <div class="pkg-main">
          <div class="pkg-meta">
            <span class="pkg-badge">${escapeHtml(pkg.badge)}</span>
            <span class="pkg-en" lang="en">${escapeHtml(pkg.enTitle)}</span>
          </div>
          <h3>${escapeHtml(pkg.title)}</h3>
          <p class="pkg-summary">${escapeHtml(summary)}</p>
          <div class="pkg-tags">
            ${shownTests.map((test) => `<span class="pkg-tag pkg-tag--abbr" lang="en">${escapeHtml(test.abbr)}</span>`).join('')}
            ${rest > 0 ? `<span class="pkg-tag pkg-more">+ ${faNum(rest)} آزمایش</span>` : ''}
            ${moreLabel ? `<span class="pkg-tag">${moreLabel}</span>` : ''}
          </div>
        </div>
        <div class="pkg-side">
          <div class="pkg-fact"><span>آماده‌سازی</span><strong>${escapeHtml(fasting)}</strong></div>
          <div class="pkg-fact"><span>شامل</span><strong>${faNum(pkg.tests.length)} آزمایش</strong></div>
          <button type="button" class="btn btn-outline btn-small" data-open-package="${escapeHtml(pkg.id)}">مشاهدهٔ پکیج
            <svg class="icon" aria-hidden="true"><use href="#icon-arrow-left"></use></svg>
          </button>
        </div>
      </article>
    `;
  }).join('');
  const moreButton = $('#loadMorePackages');
  if (moreButton) {
    moreButton.hidden = list.length <= state.packageVisibleCount;
    const remaining = Math.max(0, list.length - state.packageVisibleCount);
    moreButton.textContent = remaining > 5 ? 'نمایش ۵ پکیج بیشتر' : `نمایش ${faNum(remaining)} پکیج بیشتر`;
  }
  persianizeNumbers($('#packages'));
}

function openPackageDialog(id) {
  const pkg = TEST_PACKAGES.find((item) => item.id === id);
  const dialog = $('#packageDialog');
  const body = $('#packageDialogBody');
  if (!pkg || !dialog || !body) return;
  const isPro = state.audience === 'pro';
  const tests = pkg.tests.map((testId) => getTest(testId)).filter(Boolean);
  const color = packageColor(pkg);

  body.innerHTML = `
    <div class="dialog-head">
      <div>
        <span class="mono-label" lang="en">CURATED PROFILE / ${escapeHtml(pkg.id.toUpperCase())}</span>
        <h2 id="packageDialogTitle">${escapeHtml(pkg.title)}</h2>
      </div>
      <button type="button" class="icon-btn" data-close-dialog aria-label="بستن پکیج" autofocus>
        <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
      </button>
    </div>
    <div class="package-dialog-body" style="--pkg-color:${color}">
      <div class="pkg-dialog-hero">
        <div>
          <div class="pkg-dialog-meta">
            <span class="pkg-badge">${escapeHtml(pkg.badge)}</span>
            <span class="mono-label">${faNum(pkg.tests.length)} آزمایش</span>
          </div>
          <p class="pkg-dialog-en" lang="en">${escapeHtml(pkg.enTitle)}</p>
          <p class="pkg-dialog-summary">${escapeHtml(isPro ? pkg.pro.clinicalIndication : pkg.public.whoNeeds)}</p>
        </div>
        <span class="pkg-dialog-icon" aria-hidden="true">${pkg.svg}</span>
      </div>

      <section class="dialog-section">
        <h3><svg class="icon" aria-hidden="true"><use href="#icon-book"></use></svg>آزمایش‌های این پکیج</h3>
        <ul class="pkg-test-list">
          ${tests.map((test) => `<li><button type="button" class="pkg-test-link" data-open-test="${escapeHtml(test.id)}"><span>${escapeHtml(test.nameFa)}</span><small lang="en">${escapeHtml(test.abbr)}</small></button></li>`).join('')}
        </ul>
      </section>

      <section class="dialog-section">
        <h3><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>موارد تکمیلی</h3>
        <ul class="pkg-extra-list">
          ${(pkg.extraMarkers || []).map((marker) => `<li><span class="extra-code" lang="en">${escapeHtml(marker.code)}</span><span>${escapeHtml(marker.label)}</span></li>`).join('')}
        </ul>
      </section>

      <section class="dialog-section">
        <h3><svg class="icon" aria-hidden="true"><use href="#icon-clock"></use></svg>آماده‌سازی و زمان‌بندی</h3>
        <div class="pkg-info-grid">
          <div class="info-tile"><span>ناشتایی</span><strong>${escapeHtml(pkg.fasting.required ? pkg.fasting.hours : 'لازم نیست')}</strong></div>
          <div class="info-tile"><span>بهترین زمان</span><strong>${escapeHtml(pkg.bestTime)}</strong></div>
          <div class="info-tile"><span>تکرار پیشنهادی</span><strong>${escapeHtml(pkg.frequency)}</strong></div>
        </div>
        <p class="pkg-dialog-summary">${escapeHtml(pkg.public.prepSummary)}</p>
      </section>

      <section class="dialog-section aud-public-only">
        <h3><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>چه کسانی بیشتر به این پکیج نیاز دارند؟</h3>
        <div class="pkg-audience-block">
          <p>${escapeHtml(pkg.public.whoNeeds)}</p>
          <ul class="uses-list">
            ${(pkg.public.symptoms || []).map((symptom) => `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(symptom)}</span></li>`).join('')}
          </ul>
        </div>
      </section>

      <section class="dialog-section aud-pro-only">
        <h3><svg class="icon" aria-hidden="true"><use href="#icon-book"></use></svg>الگوریتم و ملاحظات پیش‌آزمایشگاهی</h3>
        <div class="pro-detail-list">
          <div class="pro-detail-item"><span>الگوریتم بالینی</span><p>${escapeHtml(pkg.pro.algorithm)}</p></div>
          <div class="pro-detail-item"><span>ملاحظات نمونه</span><p>${escapeHtml(pkg.pro.preAnalytical)}</p></div>
        </div>
      </section>

      <div class="dialog-actions">
        <button type="button" class="btn btn-primary" data-package-action="show-tests">دیدن آزمایش‌های این پکیج در کتابخانه
          <svg class="icon" aria-hidden="true"><use href="#icon-arrow-left"></use></svg>
        </button>
        <button type="button" class="btn btn-outline" data-close-dialog>بستن</button>
      </div>
    </div>
  `;
  dialog.dataset.packageId = pkg.id;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  persianizeNumbers(body);
}

/* ---------- Preparation ---------- */
const CONDITION_CATEGORY_STYLES = {
  fasting: ['var(--c-amber-700)', 'var(--c-amber-100)'],
  timing: ['var(--c-blue-900)', 'var(--c-blue-100)'],
  interference: ['var(--c-magenta-700)', 'var(--c-magenta-100)'],
  specimen: ['var(--c-teal-700)', 'var(--c-teal-100)']
};

function renderPrepTimeline() {
  const container = $('#prepTimeline');
  if (!container) return;
  const stepColors = ['var(--c-teal-700)', 'var(--c-amber-700)', 'var(--c-blue-900)', 'var(--c-magenta-700)'];
  const isPro = state.audience === 'pro';
  container.innerHTML = PREP_TIMELINE.map((step, index) => `
    <li class="timeline-step" style="--step-color:${stepColors[index % stepColors.length]}">
      <span class="timeline-step-time">${escapeHtml(step.time)}</span>
      <strong class="timeline-step-title">${escapeHtml(step.title)}</strong>
      <p class="timeline-step-text">${escapeHtml(isPro ? step.proText : step.publicText)}</p>
    </li>
  `).join('');
}

function renderConditionFilters() {
  const container = $('#conditionFilters');
  if (!container) return;
  container.innerHTML = CONDITION_CATEGORIES.map((category) => {
    const count = category.id === 'all'
      ? SPECIAL_CONDITIONS.length
      : SPECIAL_CONDITIONS.filter((condition) => condition.category === category.id).length;
    return `<button type="button" class="chip" data-condition-category="${escapeHtml(category.id)}" aria-pressed="${state.conditionCategory === category.id}">${escapeHtml(category.name)} <span aria-hidden="true">· ${faNum(count)}</span></button>`;
  }).join('');
}

function renderConditions() {
  renderConditionFilters();
  const container = $('#conditionsList');
  if (!container) return;
  const openIds = new Set(
    $$('details.condition-card[open]', container).map((details) => details.id.replace('condition-', ''))
  );
  const list = SPECIAL_CONDITIONS.filter((condition) =>
    state.conditionCategory === 'all' || condition.category === state.conditionCategory
  );
  const isPro = state.audience === 'pro';

  container.innerHTML = list.map((condition) => {
    const styles = CONDITION_CATEGORY_STYLES[condition.category] || CONDITION_CATEGORY_STYLES.specimen;
    const icon = CONDITION_ICONS[condition.id] || CONDITION_ICONS['fasting-protocol'];
    const related = (condition.relatedTests || []).map((id) => getTest(id)).filter(Boolean);
    const publicBlock = `
      <div class="aud-public-only">
        <p class="cond-summary">${escapeHtml(condition.public.summary)}</p>
        <div class="cond-columns">
          <div class="cond-list-box cond-list-box--allowed">
            <h4><svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>مجاز است</h4>
            <ul>${condition.public.allowed.map((item) => `<li><svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg><span>${escapeHtml(item)}</span></li>`).join('')}</ul>
          </div>
          <div class="cond-list-box cond-list-box--forbidden">
            <h4><svg class="icon" aria-hidden="true"><use href="#icon-x"></use></svg>انجام ندهید</h4>
            <ul>${condition.public.forbidden.map((item) => `<li><svg class="icon" aria-hidden="true"><use href="#icon-x"></use></svg><span>${escapeHtml(item)}</span></li>`).join('')}</ul>
          </div>
        </div>
        <div class="cond-why"><strong>چرا مهم است؟</strong>${escapeHtml(condition.public.whyMatters)}</div>
      </div>
    `;
    const proBlock = `
      <div class="aud-pro-only">
        <div class="pro-detail-list">
          <div class="pro-detail-item"><span>مکانیسم / زمینه</span><p>${escapeHtml(condition.pro.mechanism)}</p></div>
          <div class="pro-detail-item"><span>برآورد خطا و سوگیری</span><p>${escapeHtml(condition.pro.biasEstimate)}</p></div>
          <div class="pro-detail-item"><span>معیار رد نمونه / اقدام</span><p>${escapeHtml(condition.pro.rejectionCriteria)}</p></div>
          <div class="pro-detail-item"><span>مرجع</span><p>${escapeHtml(condition.pro.clsiRef)}</p></div>
        </div>
      </div>
    `;
    return `
      <details class="condition-card" id="condition-${escapeHtml(condition.id)}" style="--cond-color:${styles[0]};--cond-bg:${styles[1]}"${openIds.has(condition.id) ? ' open' : ''}>
        <summary>
          <span class="cond-icon" aria-hidden="true">${icon}</span>
          <span class="cond-main">
            <span class="cond-meta">
              <span class="cond-severity">${escapeHtml(condition.severity)}</span>
              <span class="cond-en" lang="en">${escapeHtml(condition.enTitle)}</span>
            </span>
            <span class="cond-title">${escapeHtml(condition.title)}</span>
          </span>
          <svg class="icon cond-chevron" aria-hidden="true"><use href="#icon-chevron-down"></use></svg>
        </summary>
        <div class="cond-body">
          <div class="cond-body-inner">
            ${isPro ? proBlock : publicBlock}
            ${related.length ? `<div class="cond-related"><span class="related-label">آزمایش‌های مرتبط:</span>${related.map((test) => `<button type="button" class="related-chip" data-open-test="${escapeHtml(test.id)}" lang="en" aria-label="باز کردن برگهٔ ${escapeHtml(test.nameFa)}">${escapeHtml(test.abbr)}</button>`).join('')}</div>` : ''}
          </div>
        </div>
      </details>
    `;
  }).join('');
  persianizeNumbers(container);
}

/* ---------- Data dashboard ---------- */
function getPrepFlags(test) {
  const meta = getMeta(test.id);
  const special = getSpecial(test.id);
  return {
    fasting: Boolean(test.fasting.required),
    morning: /صبح|۷|۸|۹|۱۰/.test(special.bestTime || ''),
    biotin: /بیوتین|biotin/i.test(`${meta.pro.interferences || ''} ${test.fasting.note || ''}`),
    urgent: Boolean(test.urgent)
  };
}

function tableHtml(caption, headers, rows) {
  return `<div class="table-scroll"><table><caption>${escapeHtml(caption)}</caption><thead><tr>${headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function renderAnalytics() {
  const coverageEl = $('#coverageChart');
  const tatEl = $('#tatChart');
  const matrixEl = $('#prepMatrixChart');
  if (!coverageEl || !tatEl || !matrixEl) return;

  const coverage = Charts.renderCoverageChart(coverageEl, LAB_TESTS, (categoryId) => {
    applyLibraryFilter(categoryId, 'type', { fresh: true, scroll: true });
  });
  const coverageRows = (coverage && coverage.rows) || CATEGORIES.map((category) => ({
    id: category.id, name: category.name,
    count: LAB_TESTS.filter((test) => test.category === category.id).length
  }));
  const sortedCoverage = [...coverageRows].sort((a, b) => b.count - a.count);
  if (sortedCoverage.length) {
    const top = sortedCoverage[0];
    const bottom = sortedCoverage[sortedCoverage.length - 1];
    const summary = $('#coverageSummary');
    if (summary) summary.textContent = `بیشترین پوشش: ${top.name} با ${faNum(top.count)} آزمایش؛ کمترین پوشش: ${bottom.name} با ${faNum(bottom.count)} آزمایش.`;
    const table = $('#coverageTable');
    if (table) table.innerHTML = tableHtml(
      'تعداد آزمایش‌ها به تفکیک نوع بالینی',
      ['نوع بالینی', 'تعداد آزمایش', 'سهم از کل'],
      [...coverageRows].sort((a, b) => b.count - a.count).map((row) => [row.name, faNum(row.count), `${faDecimal(((row.count / LAB_TESTS.length) * 100).toFixed(1))}٪`])
    );
  }

  Charts.renderTatChart(tatEl, LAB_TESTS, (testId) => { location.hash = `#test/${testId}`; });
  const sortedTat = [...LAB_TESTS].sort((a, b) => a.specimen.tatHours - b.specimen.tatHours);
  if (sortedTat.length) {
    const fastest = sortedTat[0];
    const slowest = sortedTat[sortedTat.length - 1];
    const summary = $('#tatSummary');
    if (summary) summary.textContent = `سریع‌ترین زمان پاسخ‌دهی: ${fastest.abbr} با ${faDecimal(fastest.specimen.tatHours)} ساعت؛ طولانی‌ترین: ${slowest.abbr} با ${faDecimal(slowest.specimen.tatHours)} ساعت.`;
    const table = $('#tatTable');
    if (table) table.innerHTML = tableHtml(
      'زمان پاسخ‌دهی تقریبی و نیاز به ناشتایی',
      ['آزمایش', 'نام آزمایش', 'زمان پاسخ‌دهی (ساعت)', 'ناشتایی'],
      sortedTat.map((test) => [test.abbr, test.nameFa, faDecimal(test.specimen.tatHours), test.fasting.required ? 'لازم است' : 'لازم نیست'])
    );
  }

  Charts.renderPrepMatrix(matrixEl, LAB_TESTS, TEST_AUDIENCE_META, TEST_SPECIAL_CONDITIONS, (testId) => {
    location.hash = `#test/${testId}`;
  });
  const flagRows = LAB_TESTS.map((test) => ({ test, flags: getPrepFlags(test) }));
  const countFlags = (key) => flagRows.filter((row) => row.flags[key]).length;
  const summary = $('#matrixSummary');
  if (summary) {
    summary.textContent = `از ${faNum(LAB_TESTS.length)} آزمایش، ${faNum(countFlags('fasting'))} مورد ناشتایی، ${faNum(countFlags('morning'))} مورد ترجیح صبح، ${faNum(countFlags('biotin'))} مورد هشدار بیوتین و ${faNum(countFlags('urgent'))} مورد اورژانسی علامت خورده‌اند.`;
  }
  const table = $('#matrixTable');
  if (table) table.innerHTML = tableHtml(
    'نیازها و هشدارهای پیش از نمونه‌گیری به تفکیک آزمایش',
    ['آزمایش', 'ناشتایی', 'ترجیح صبح', 'هشدار بیوتین', 'اورژانسی'],
    flagRows.map(({ test, flags }) => [
      test.abbr,
      flags.fasting ? 'بله' : 'خیر',
      flags.morning ? 'بله' : 'خیر',
      flags.biotin ? 'بله' : 'خیر',
      flags.urgent ? 'بله' : 'خیر'
    ])
  );
  persianizeNumbers($('#data'));
}

/* ---------- Unit conversion and display helpers ---------- */
function convertToSI(test, value) {
  const si = getMeta(test.id).pro.siConvert;
  if (!si) return value;
  if (typeof si.formula === 'function') return Number(si.formula(value));
  if (Number.isFinite(Number(si.factor))) return value * Number(si.factor);
  return value;
}

function convertFromSI(test, value) {
  const si = getMeta(test.id).pro.siConvert;
  if (!si) return value;
  if (typeof si.reverse === 'function') return Number(si.reverse(value));
  if (Number.isFinite(Number(si.factor)) && Number(si.factor) !== 0) return value / Number(si.factor);
  return value;
}

function displayDecimals(test, range) {
  const span = Math.abs(range.normalHigh - range.normalLow);
  if (span <= 0.5) return 2;
  if (span < 20) return 1;
  return 0;
}

function getUnitInfo(test, range, useSI) {
  const si = getMeta(test.id).pro.siConvert;
  if (useSI && si) {
    const decimals = Number.isFinite(Number(si.decimals)) ? Number(si.decimals) : 2;
    return {
      unit: si.unit,
      decimals,
      useSI: true,
      fromStd: (value) => convertToSI(test, value),
      toStd: (value) => convertFromSI(test, value)
    };
  }
  return {
    unit: test.unit,
    decimals: displayDecimals(test, range),
    useSI: false,
    fromStd: (value) => value,
    toStd: (value) => value
  };
}

function formatDisplayNumber(value, decimals) {
  if (!Number.isFinite(Number(value))) return '—';
  const fixed = Number(value).toFixed(decimals);
  return fixed.replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}

function convertRangeForDisplay(test, range, useSI, info = getUnitInfo(test, range, useSI)) {
  const normalLow = info.fromStd(range.normalLow);
  const normalHigh = info.fromStd(range.normalHigh);
  const borderlineHigh = Number.isFinite(Number(range.borderlineHigh))
    ? info.fromStd(Number(range.borderlineHigh))
    : undefined;
  const normalText = useSI
    ? `${formatDisplayNumber(normalLow, info.decimals)} – ${formatDisplayNumber(normalHigh, info.decimals)} ${info.unit}`
    : range.normalText;
  return {
    ...range,
    min: info.fromStd(range.min),
    max: info.fromStd(range.max),
    normalLow,
    normalHigh,
    borderlineHigh,
    normalText,
    unit: info.unit,
    decimals: info.decimals
  };
}

function defaultValueForRange(range, decimals) {
  const raw = range.normalLow + (range.normalHigh - range.normalLow) * 0.45;
  return Number(raw.toFixed(Math.max(decimals, 2)));
}

function niceStep(span) {
  const raw = Math.abs(span) / 100;
  if (!Number.isFinite(raw) || raw <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const fraction = raw / power;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return Number((nice * power).toPrecision(6));
}

function parseNumericInput(rawValue) {
  const latin = String(rawValue ?? '')
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[٫،]/g, '.')
    .replace(/,/g, '.')
    .trim();
  if (!latin) return NaN;
  return Number(latin);
}

let tubeCounter = 0;
function createTubeSvg(hex) {
  tubeCounter += 1;
  const uid = `tubeGrad${tubeCounter}`;
  return `<svg viewBox="0 0 56 86" role="img" aria-label="نمای شماتیک لولهٔ نمونه‌گیری">
    <defs>
      <linearGradient id="${uid}cap" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${escapeHtml(hex)}"/>
        <stop offset="0.6" stop-color="${escapeHtml(hex)}" stop-opacity="0.8"/>
        <stop offset="1" stop-color="#14202b" stop-opacity="0.28"/>
      </linearGradient>
      <linearGradient id="${uid}glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f8f6f0"/>
        <stop offset="0.45" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#e9e5dc"/>
      </linearGradient>
    </defs>
    <rect x="13" y="3" width="30" height="15" rx="4" fill="url(#${uid}cap)" stroke="#14202b" stroke-opacity="0.25" stroke-width="1"/>
    <line x1="19" y1="5" x2="19" y2="15" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.2"/>
    <line x1="28" y1="5" x2="28" y2="15" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.2"/>
    <line x1="37" y1="5" x2="37" y2="15" stroke="#14202b" stroke-opacity="0.15" stroke-width="1.2"/>
    <path d="M16.5 18h23v43a11.5 11.5 0 0 1-23 0V18Z" fill="url(#${uid}glass)" stroke="#9a958b" stroke-width="1.6"/>
    <path d="M18.8 46h18.4v15a9.2 9.2 0 0 1-18.4 0V46Z" fill="${escapeHtml(hex)}" fill-opacity="0.36"/>
    <ellipse cx="28" cy="46" rx="9.2" ry="2.6" fill="${escapeHtml(hex)}" fill-opacity="0.5"/>
    <line x1="21.5" y1="25" x2="21.5" y2="61" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.82"/>
    <line x1="31" y1="29" x2="37" y2="29" stroke="#9a958b" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="32.5" y1="35" x2="37" y2="35" stroke="#9a958b" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- Test detail ---------- */
function renderDetail(test) {
  if (!test) return;
  const view = $('#detailView');
  if (!view) return;
  Charts.dispose('detailGauge');
  Charts.dispose('detailRange');

  const meta = getMeta(test.id);
  const category = getCategory(test.category);
  const condition = getSpecial(test.id);
  const isPro = state.audience === 'pro';
  const ranges = test.ranges;
  const rangeIndex = Math.min(Math.max(state.detail.rangeIndex, 0), ranges.length - 1);
  state.detail.rangeIndex = rangeIndex;
  const range = ranges[rangeIndex];
  const info = getUnitInfo(test, range, state.detail.useSI);
  const convertedRange = convertRangeForDisplay(test, range, state.detail.useSI, info);
  const validValue = Number.isFinite(Number(state.detail.valueStd));
  const displayValue = validValue ? info.fromStd(Number(state.detail.valueStd)) : NaN;
  const sliderValue = validValue ? Math.min(Math.max(displayValue, convertedRange.min), convertedRange.max) : convertedRange.normalLow;
  const step = niceStep(convertedRange.max - convertedRange.min);
  const si = meta.pro.siConvert;
  const related = (test.related || []).map((id) => getTest(id)).filter(Boolean);
  const methodMatch = test.specimen.method.match(/^(.*?)\s*\((.+)\)\s*$/);
  const methodFa = methodMatch ? methodMatch[1] : test.specimen.method;
  const methodEn = methodMatch ? methodMatch[2] : '';
  const categoryLabel = category.name;
  const fastingChip = test.fasting.required
    ? `<span class="info-chip info-chip--warm"><svg class="icon" aria-hidden="true"><use href="#icon-clock"></use></svg>ناشتایی: ${escapeHtml(test.fasting.hours)}</span>`
    : `<span class="info-chip"><svg class="icon" aria-hidden="true"><use href="#icon-clock"></use></svg>بدون نیاز به ناشتایی</span>`;
  const statusChip = test.urgent
    ? `<span class="info-chip info-chip--warm"><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>اورژانسی / STAT</span>`
    : '';
  const popularChip = test.popular
    ? `<span class="info-chip info-chip--strong"><svg class="icon" aria-hidden="true"><use href="#icon-book"></use></svg>پرتکرار</span>`
    : '';

  const spotlightHtml = isPro
    ? `<div class="spotlight">
        <article class="spotlight-card spotlight-card--pro">
          <h3><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>تداخل‌ها و خطاهای پیش‌آزمایشگاهی</h3>
          <p>${escapeHtml(meta.pro.interferences)}</p>
        </article>
        <article class="spotlight-card spotlight-card--info">
          <h3><svg class="icon" aria-hidden="true"><use href="#icon-arrow-right"></use></svg>گام بعدی / Reflex</h3>
          <p>${escapeHtml(meta.pro.reflex)}</p>
        </article>
      </div>`
    : `<div class="spotlight">
        <article class="spotlight-card spotlight-card--warn">
          <h3><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>چه زمانی جدی‌تر بگیرم؟</h3>
          <p>${escapeHtml(meta.public.whenToSeeDoctor)}</p>
        </article>
        <article class="spotlight-card spotlight-card--info">
          <h3><svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>یک قدم کوچک برای امروز</h3>
          <p>${escapeHtml(meta.public.lifestyleTip)}</p>
        </article>
      </div>`;

  const prepIcons = ['clock', 'droplet', 'info'];
  const prepHtml = test.prep.map((item, index) => `
    <div class="prep-item">
      <span class="prep-item-icon" aria-hidden="true"><svg class="icon"><use href="#icon-${prepIcons[index % prepIcons.length]}"></use></svg></span>
      <div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.desc)}</p></div>
    </div>
  `).join('');

  const subParamsHtml = test.subParams && test.subParams.length
    ? `<div class="sim-subparams">
        <h3>اجزای دیگر این آزمایش</h3>
        <div class="subparam-grid">
          ${test.subParams.map((item) => `<div class="subparam"><strong>${escapeHtml(item.name)}</strong><span class="sub-range" dir="ltr">${escapeHtml(item.range)}</span><small>${escapeHtml(item.note)}</small></div>`).join('')}
        </div>
      </div>`
    : '';

  const siToggleHtml = si
    ? `<div class="sim-unit-row"><button type="button" class="chip sim-unit-toggle" id="simUnitToggle" aria-pressed="${state.detail.useSI}">${state.detail.useSI ? `نمایش در ${escapeHtml(test.unit)}` : `نمایش در ${escapeHtml(si.unit)}`}</button></div>`
    : '';

  const proCardHtml = isPro
    ? `<section class="aside-card aside-card--pro" aria-labelledby="proDetailsTitle">
        <h2 class="aside-title" id="proDetailsTitle"><svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>جزئیات تخصصی</h2>
        <div class="aside-pro-list">
          <div class="pro-fact"><span>LOINC</span><strong dir="ltr" lang="en">${escapeHtml(meta.pro.loinc)}</strong></div>
          <div class="pro-fact"><span>CPT</span><strong dir="ltr" lang="en">${escapeHtml(meta.pro.cpt)}</strong></div>
          <div class="pro-fact pro-fact--critical"><span>مقدار بحرانی پایین</span><strong>${escapeHtml(meta.pro.criticalLow)}</strong></div>
          <div class="pro-fact pro-fact--critical"><span>مقدار بحرانی بالا</span><strong>${escapeHtml(meta.pro.criticalHigh)}</strong></div>
          <div class="pro-fact"><span>تداخل‌ها</span><strong>${escapeHtml(meta.pro.interferences)}</strong></div>
          <div class="pro-fact"><span>الگوریتم Reflex</span><strong>${escapeHtml(meta.pro.reflex)}</strong></div>
        </div>
      </section>`
    : '';

  const relatedHtml = related.length
    ? `<section class="aside-card" aria-labelledby="relatedTitle">
        <h2 class="aside-title" id="relatedTitle"><svg class="icon" aria-hidden="true"><use href="#icon-link"></use></svg>آزمایش‌های مرتبط</h2>
        <div class="related-list">
          ${related.map((item) => `<button type="button" class="related-link" data-open-test="${escapeHtml(item.id)}"><span class="related-link-name">${escapeHtml(item.nameFa)}</span><span class="related-link-abbr" lang="en">${escapeHtml(item.abbr)}</span></button>`).join('')}
        </div>
      </section>`
    : '';

  const heroChips = [
    fastingChip,
    `<span class="info-chip"><span class="legend-swatch" style="--legend-color:${escapeHtml(test.specimen.tubeHex)}" aria-hidden="true"></span>${escapeHtml(test.specimen.tubeName.split('(')[0].trim())}</span>`,
    `<span class="info-chip"><svg class="icon" aria-hidden="true"><use href="#icon-clock"></use></svg>پاسخ تقریبی: ${faDecimal(test.specimen.tatHours)} ساعت</span>`,
    `<span class="info-chip"><svg class="icon" aria-hidden="true"><use href="#icon-clock"></use></svg>${escapeHtml(condition.bestTime)}</span>`,
    popularChip,
    statusChip,
    modernBadgeHtml(test.id),
    isPro ? `<span class="info-chip info-chip--strong" lang="en">LOINC ${escapeHtml(meta.pro.loinc)}</span>` : ''
  ].join('');

  view.innerHTML = `
    <div class="detail-wrap">
      <nav class="breadcrumbs" aria-label="مسیر صفحه">
        <a href="#home">خانه</a><span aria-hidden="true">/</span>
        <a href="#tests">کتابخانهٔ آزمایش‌ها</a><span aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtml(test.abbr)}</span>
      </nav>

      <div class="detail-toolbar">
        <a class="back-link" href="#tests">
          <svg class="icon" aria-hidden="true"><use href="#icon-arrow-right"></use></svg>
          بازگشت به کتابخانه
        </a>
        <div class="detail-tools">
          <button type="button" class="btn btn-ghost btn-small" id="copyTestBtn">
            <svg class="icon" aria-hidden="true"><use href="#icon-link"></use></svg>کپی پیوند
          </button>
          <button type="button" class="btn btn-ghost btn-small" id="printTestBtn">
            <svg class="icon" aria-hidden="true"><use href="#icon-printer"></use></svg>چاپ برگه
          </button>
        </div>
      </div>

      <header class="detail-hero" style="--cat-color:${categoryColor(test.category)}">
        <div class="detail-watermark" aria-hidden="true">${escapeHtml(test.abbr)}</div>
        <div class="detail-hero-top">
          <span class="test-abbr test-abbr--lg" lang="en">${escapeHtml(test.abbr)}</span>
          <span class="cat-label">${categoryMark(test.category)}${escapeHtml(categoryLabel)}</span>
          <span class="mono-label" lang="en">${escapeHtml(test.code)}</span>
        </div>
        <h1 tabindex="-1">${escapeHtml(test.nameFa)}</h1>
        <p class="detail-en" lang="en">${escapeHtml(test.nameEn)}</p>
        <p class="detail-summary">${escapeHtml(isPro ? test.shortSummary : meta.public.simpleDesc)}</p>
        <div class="detail-hero-chips">${heroChips}</div>
        ${test.id === 'trop' ? `<p class="urgent-note"><svg class="icon" aria-hidden="true"><use href="#icon-heart-pulse"></use></svg><span><strong>درد قفسهٔ سینه یک وضعیت اورژانسی است.</strong> در صورت درد فعال، تنگی نفس یا تعریق سرد، فوراً با اورژانس تماس بگیرید؛ منتظر نتیجهٔ آزمایش نمانید.</span></p>` : ''}
        <div class="evidence-strip" aria-label="شفافیت منبع و کاربرد این برگه">
          <div><span>مراجع این برگه</span><strong>${faNum((test.references || []).length)} منبع</strong></div>
          <div><span>بازبینی بالینی</span><strong>${escapeHtml(getClinicalReviewLabel())}</strong></div>
          <div><span>دامنهٔ کاربرد</span><strong>آموزشی، نه تشخیص</strong></div>
          <div><span>نسخهٔ محتوا</span><strong>۲.۰</strong></div>
        </div>
      </header>

      <nav class="detail-toc" aria-label="بخش‌های این برگه">
        <button type="button" data-detail-scroll="result" aria-current="true">۰۱ نتیجه</button>
        <button type="button" data-detail-scroll="interpretation">۰۲ تفسیر</button>
        <button type="button" data-detail-scroll="prepDetail">۰۳ آماده‌سازی</button>
        <button type="button" data-detail-scroll="rangeChartSection">۰۴ بازه‌های مرجع</button>
        <button type="button" data-detail-scroll="usesRefs">۰۵ منابع</button>
      </nav>

      <div class="detail-layout">
        <div class="detail-main">
          <section class="detail-section" id="result" aria-labelledby="resultTitle">
            <header class="detail-section-head">
              <span class="section-index">01 / RESULT READER</span>
              <h2 id="resultTitle">${isPro ? 'شبیه‌ساز نتیجه و بازهٔ مرجع' : 'نتیجه‌ات را این‌جا بخوان.'}</h2>
              <p>عدد برگهٔ آزمایش را وارد کنید یا اسلایدر را حرکت دهید؛ جایگاه آن را در بازهٔ مرجع ببینید. این ابزار آموزشی است، نه تشخیص پزشکی.</p>
            </header>

            <div class="sim-controls">
              <div class="field">
                <label for="simRangeGroup">گروه مرجع</label>
                <select id="simRangeGroup">
                  ${ranges.map((item, index) => `<option value="${index}"${index === rangeIndex ? ' selected' : ''}>${escapeHtml(item.label)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="simValueInput">نتیجهٔ شما</label>
                <div class="sim-input-wrap">
                  <input id="simValueInput" type="text" inputmode="decimal" autocomplete="off" value="${validValue ? persianizeText(formatDisplayNumber(displayValue, info.decimals)) : ''}" aria-describedby="simDisclaimer" />
                  <span class="sim-unit" id="simUnit">${escapeHtml(info.unit)}</span>
                </div>
              </div>
              ${siToggleHtml}
              <div class="field sim-slider-field">
                <label for="simSlider">حرکت روی طیف</label>
                <div class="sim-slider-row">
                  <input id="simSlider" type="range" dir="ltr" min="${convertedRange.min}" max="${convertedRange.max}" step="${step}" value="${sliderValue}" />
                  <button type="button" class="text-btn sim-reset-btn" id="simResetBtn">بازگشت به میانهٔ بازه</button>
                </div>
              </div>
            </div>

            <div class="sim-grid">
              <div class="sim-gauge-wrap">
                <div class="sim-gauge" id="resultGauge" role="img" aria-label="گیج شماتیک نتیجه در برابر بازهٔ مرجع"></div>
                <div class="sim-gauge-center">
                  <strong class="sim-gauge-value" id="simGaugeValue">${validValue ? formatDisplayNumber(displayValue, info.decimals) : '—'}</strong>
                  <span class="sim-gauge-unit" id="simGaugeUnit">${escapeHtml(info.unit)}</span>
                  <span class="sim-gauge-label" id="simGaugeLabel">${escapeHtml(test.primaryParam)}</span>
                  <span class="sim-gauge-status" id="simGaugeStatus" data-status="normal">در بازهٔ مرجع</span>
                </div>
              </div>
              <div class="sim-side">
                <div class="sim-status" id="simStatus" data-status="normal" role="status" aria-live="polite"></div>
                <div class="sim-range-strip" id="simRangeStrip" role="img" aria-label="نمودار شماتیک بازهٔ مرجع"></div>
                <div class="sim-range-legend" aria-hidden="true">
                  <span class="legend-item"><span class="legend-swatch" style="--legend-color:var(--status-low-solid)"></span>کمتر از بازه</span>
                  <span class="legend-item"><span class="legend-swatch" style="--legend-color:var(--c-teal-600)"></span>بازهٔ مرجع</span>
                  <span class="legend-item"><span class="legend-swatch" style="--legend-color:var(--c-amber-500)"></span>مرزی</span>
                  <span class="legend-item"><span class="legend-swatch" style="--legend-color:var(--status-high-solid)"></span>بالاتر از بازه</span>
                </div>
                <p class="sim-disclaimer" id="simDisclaimer">این شبیه‌ساز فقط برای آموزش است و تشخیص پزشکی نمی‌دهد. بازه‌ها ممکن است در آزمایشگاه شما متفاوت باشند؛ برگهٔ رسمی آزمایشگاه خود را مبنا قرار دهید.</p>
                <p class="sim-review-line">
                  <svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>
                  <span>${escapeHtml(CLINICAL_SOURCE_LABEL)} · ${escapeHtml(getClinicalReviewLabel())}</span>
                </p>
              </div>
            </div>
            ${subParamsHtml}
          </section>

          <section class="detail-section" id="interpretation" aria-labelledby="interpretationTitle">
            <header class="detail-section-head">
              <span class="section-index">02 / INTERPRETATION</span>
              <h2 id="interpretationTitle">${isPro ? 'تفسیر و زمینهٔ بالینی' : 'این عدد چه می‌گوید؟'}</h2>
              <p>${isPro ? 'علل شایع افزایش یا کاهش مقدار آزمایش و نکات کلیدی برای تصمیم‌گیری بالینی.' : 'علل شایع افزایش یا کاهش این آزمایش را ببینید. این فهرست‌ها تشخیص نیستند و پزشک شما را از زمینهٔ بالینی کمک می‌گیرند.'}</p>
            </header>
            ${spotlightHtml}
            <div class="interp-grid">
              <article class="interp-box interp-box--high">
                <h3><svg class="icon" aria-hidden="true"><use href="#icon-arrow-right"></use></svg>اگر بالاتر از بازه باشد</h3>
                <ul>${(test.interpretation.high || []).map((item) => `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`).join('')}</ul>
              </article>
              <article class="interp-box interp-box--low">
                <h3><svg class="icon" aria-hidden="true"><use href="#icon-arrow-left"></use></svg>اگر پایین‌تر از بازه باشد</h3>
                <ul>${(test.interpretation.low || []).map((item) => `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`).join('')}</ul>
              </article>
            </div>
            <div class="pearl">
              <svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>
              <div><strong>نکتهٔ بالینی</strong><p>${escapeHtml(test.interpretation.clinicalTip)}</p></div>
            </div>
          </section>

          <section class="detail-section" id="prepDetail" aria-labelledby="prepDetailTitle">
            <header class="detail-section-head">
              <span class="section-index">03 / BEFORE THE SAMPLE</span>
              <h2 id="prepDetailTitle">برای این آزمایش، چطور آماده شوم؟</h2>
              <p>ناشتایی، زمان مراجعه و محدودیت‌های قبل از نمونه‌گیری را قبل از رفتن به آزمایشگاه مرور کنید.</p>
            </header>
            <div class="detail-prep-grid">${prepHtml}</div>
            <div class="special-strip">
              <span class="special-item"><strong>ناشتایی:</strong>${escapeHtml(condition.fastingShort)}</span>
              <span class="special-item"><strong>بهترین زمان:</strong>${escapeHtml(condition.bestTime)}</span>
              <span class="special-item"><strong>محدودیت کلیدی:</strong>${escapeHtml(condition.keyRestriction)}</span>
            </div>
            ${isPro ? `<div class="pro-reject"><strong>معیار رد نمونه / پایداری</strong>${escapeHtml(condition.proReject)}</div>` : ''}
          </section>

          <section class="detail-section" id="rangeChartSection" aria-labelledby="rangeChartTitle">
            <header class="detail-section-head">
              <span class="section-index">04 / REFERENCE RANGES</span>
              <h2 id="rangeChartTitle">${isPro ? 'مقایسهٔ بازه‌های مرجع' : 'بازه‌های مرجع در یک نگاه'}</h2>
              <p>بازهٔ معمول ${escapeHtml(test.primaryParam)} برای گروه‌های مختلف. بازه‌های مرجع بین آزمایشگاه‌ها و روش‌های سنجش متفاوت‌اند.</p>
            </header>
            <div class="range-chart-wrap" id="referenceRangeChart" role="img" aria-label="نمودار میله‌ای مقایسهٔ بازه‌های مرجع ${escapeHtml(test.primaryParam)} برای ${faNum(ranges.length)} گروه"></div>
          </section>

          <section class="detail-section" id="usesRefs" aria-labelledby="usesRefsTitle">
            <header class="detail-section-head">
              <span class="section-index">05 / USE &amp; SOURCES</span>
              <h2 id="usesRefsTitle">کاربرد بالینی و منابع</h2>
              <p>موارد اصلی تجویز و منابع مورد استناد این مدخل دانشنامه.</p>
            </header>
            <h3 class="refs-title">موارد اصلی تجویز آزمایش</h3>
            <ul class="uses-list">
              ${(test.clinicalUses || []).map((item) => `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`).join('')}
            </ul>
            <h3 class="refs-title">منابع و مراجع</h3>
            <ol class="refs-list">
              ${(test.references || []).map((item) => `<li lang="en">${escapeHtml(item)}</li>`).join('')}
            </ol>
            <div class="detail-disclaimer">
              <svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>
              <span><strong>سلب مسئولیت پزشکی:</strong> اطلاعات این دانشنامه صرفاً برای آگاهی علمی و آموزشی است و جایگزین تشخیص، درمان یا توصیهٔ پزشک معالج نیست. مقادیر مرجع ممکن است بر اساس کیت، دستگاه و جمعیت آزمایشگاه متفاوت باشند.</span>
            </div>
          </section>
        </div>

        <aside class="detail-aside" aria-label="جزئیات نمونه و اطلاعات تکمیلی" tabindex="0">
          <section class="aside-card" aria-labelledby="specimenTitle">
            <h2 class="aside-title" id="specimenTitle"><svg class="icon" aria-hidden="true"><use href="#icon-tube"></use></svg>نمونه و شرایط آزمایش</h2>
            <div class="specimen-top">
              <div class="specimen-tube">${createTubeSvg(test.specimen.tubeHex)}</div>
              <div>
                <p class="specimen-name">${escapeHtml(test.specimen.tubeName)}</p>
                <p class="specimen-type">${escapeHtml(test.specimen.type)}</p>
              </div>
            </div>
            <dl class="spec-list">
              <div class="spec-row"><dt>حجم نمونه</dt><dd><bdi>${escapeHtml(test.specimen.volume)}</bdi></dd></div>
              <div class="spec-row"><dt>زمان پاسخ‌دهی</dt><dd><bdi>${escapeHtml(test.specimen.turnaround)}</bdi></dd></div>
              <div class="spec-row"><dt>ناشتایی</dt><dd><bdi>${escapeHtml(test.fasting.hours)}</bdi></dd></div>
              <div class="spec-row"><dt>بهترین زمان</dt><dd><bdi>${escapeHtml(condition.bestTime)}</bdi></dd></div>
              <div class="spec-row"><dt>روش سنجش</dt><dd><bdi>${escapeHtml(methodFa)}</bdi>${methodEn ? `<span class="spec-en" dir="ltr" lang="en">${escapeHtml(methodEn)}</span>` : ''}</dd></div>
              <div class="spec-row"><dt>پایداری نمونه</dt><dd><bdi>${escapeHtml(test.specimen.stability)}</bdi></dd></div>
              <div class="spec-row"><dt>نکتهٔ ناشتایی</dt><dd><bdi>${escapeHtml(test.fasting.note)}</bdi></dd></div>
            </dl>
          </section>
          ${proCardHtml}
          ${relatedHtml}
        </aside>
      </div>

      <p class="detail-footer-note">نسخهٔ دانشنامه: ۲.۰ · این برگه برای آموزش است و جایگزین نظر پزشک نمی‌شود.</p>
    </div>
  `;

  setupDetailInteractions(test);
  setupDetailToc();
  updateSimulator(test);
  Charts.renderReferenceChart($('#referenceRangeChart'), test);
  persianizeNumbers(view);
}

function updateSimulator(test, options = {}) {
  const range = test.ranges[state.detail.rangeIndex] || test.ranges[0];
  if (!range) return;
  const info = getUnitInfo(test, range, state.detail.useSI);
  const convertedRange = convertRangeForDisplay(test, range, state.detail.useSI, info);
  const valid = Number.isFinite(Number(state.detail.valueStd));
  const rawValue = valid ? Number(state.detail.valueStd) : NaN;
  const displayValue = valid ? info.fromStd(rawValue) : NaN;
  const status = valid ? Charts.getStatus(range, rawValue) : 'empty';

  const gaugeValue = $('#simGaugeValue');
  if (gaugeValue) gaugeValue.textContent = valid ? formatDisplayNumber(displayValue, info.decimals) : '—';
  const gaugeUnit = $('#simGaugeUnit');
  if (gaugeUnit) gaugeUnit.textContent = info.unit;
  const gaugeLabel = $('#simGaugeLabel');
  if (gaugeLabel) gaugeLabel.textContent = test.primaryParam;
  const gaugeStatus = $('#simGaugeStatus');
  if (gaugeStatus) {
    gaugeStatus.dataset.status = status;
    gaugeStatus.textContent = statusLabel(status);
  }
  const unitEl = $('#simUnit');
  if (unitEl) unitEl.textContent = info.unit;

  const statusEl = $('#simStatus');
  if (statusEl) {
    statusEl.dataset.status = status;
    const explanationTitle = status === 'empty'
      ? 'مقدار را وارد کنید'
      : state.audience === 'pro' ? 'خوانش نتیجه' : 'این نتیجه چه معنایی دارد؟';
    statusEl.innerHTML = `
      <svg class="icon sim-status-icon" aria-hidden="true"><use href="#icon-${statusIcon(status)}"></use></svg>
      <div>
        <strong>${escapeHtml(explanationTitle)}</strong>
        <p>${escapeHtml(statusDetail(status, state.audience))}</p>
      </div>
    `;
  }

  const displayForChart = valid ? displayValue : convertedRange.normalLow;
  Charts.renderDetailRangeStrip(
    $('#simRangeStrip'),
    convertedRange,
    displayForChart,
    `نمودار بازهٔ مرجع ${test.primaryParam}: مقدار ${valid ? formatDisplayNumber(displayValue, info.decimals) : 'نامشخص'} ${info.unit}، ${statusLabel(status)}`
  );
  Charts.renderGauge($('#resultGauge'), convertedRange, displayForChart);
  const gaugeDom = $('#resultGauge');
  if (gaugeDom) {
    gaugeDom.setAttribute(
      'aria-label',
      `گیج نتیجهٔ ${test.primaryParam}: ${valid ? formatDisplayNumber(displayValue, info.decimals) : 'نامشخص'} ${info.unit}، ${statusLabel(status)}`
    );
  }

  const slider = $('#simSlider');
  const step = niceStep(convertedRange.max - convertedRange.min);
  if (slider) {
    slider.min = String(convertedRange.min);
    slider.max = String(convertedRange.max);
    slider.step = String(step);
    const clamped = valid
      ? Math.min(Math.max(displayValue, convertedRange.min), convertedRange.max)
      : convertedRange.normalLow;
    slider.value = String(clamped);
    slider.setAttribute('aria-valuetext', `${persianizeText(formatDisplayNumber(clamped, info.decimals))} ${info.unit}`);
  }

  const input = $('#simValueInput');
  if (input) {
    if (document.activeElement !== input || options.forceInput) {
      input.value = valid ? persianizeText(formatDisplayNumber(displayValue, info.decimals)) : '';
    }
  }

  const toggle = $('#simUnitToggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(state.detail.useSI));
    const si = getMeta(test.id).pro.siConvert;
    toggle.textContent = state.detail.useSI ? `نمایش در ${test.unit}` : `نمایش در ${si ? si.unit : test.unit}`;
  }
  persianizeNumbers($('#result'));
  persianizeNumbers($('#simStatus'));
}

function setupDetailInteractions(test) {
  const rangeSelect = $('#simRangeGroup');
  const numberInput = $('#simValueInput');
  const slider = $('#simSlider');
  const unitToggle = $('#simUnitToggle');
  const resetBtn = $('#simResetBtn');
  const printBtn = $('#printTestBtn');
  const copyBtn = $('#copyTestBtn');

  if (rangeSelect) {
    rangeSelect.addEventListener('change', () => {
      const nextIndex = Number(rangeSelect.value);
      state.detail.rangeIndex = Number.isFinite(nextIndex) ? nextIndex : 0;
      const range = test.ranges[state.detail.rangeIndex] || test.ranges[0];
      state.detail.valueStd = defaultValueForRange(range, displayDecimals(test, range));
      updateSimulator(test, { forceInput: true });
    });
  }

  if (numberInput) {
    numberInput.addEventListener('input', (event) => {
      if (event.isComposing) return;
      const parsed = parseNumericInput(numberInput.value);
      const range = test.ranges[state.detail.rangeIndex] || test.ranges[0];
      numberInput.setAttribute('aria-invalid', String(numberInput.value.trim() !== '' && !Number.isFinite(parsed)));
      if (!Number.isFinite(parsed)) {
        state.detail.valueStd = null;
        updateSimulator(test);
        return;
      }
      const info = getUnitInfo(test, range, state.detail.useSI);
      state.detail.valueStd = info.toStd(parsed);
      updateSimulator(test);
    });
    numberInput.addEventListener('compositionend', () => {
      numberInput.dispatchEvent(new Event('input', { bubbles: true }));
    });
    numberInput.addEventListener('blur', () => {
      numberInput.setAttribute('aria-invalid', 'false');
      if (Number.isFinite(Number(state.detail.valueStd))) updateSimulator(test);
    });
  }

  if (slider) {
    slider.addEventListener('input', () => {
      const range = test.ranges[state.detail.rangeIndex] || test.ranges[0];
      const info = getUnitInfo(test, range, state.detail.useSI);
      const display = Number(slider.value);
      if (!Number.isFinite(display)) return;
      state.detail.valueStd = info.toStd(display);
      updateSimulator(test);
    });
  }

  if (unitToggle) {
    unitToggle.addEventListener('click', () => {
      state.detail.useSI = !state.detail.useSI;
      updateSimulator(test, { forceInput: true });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const range = test.ranges[state.detail.rangeIndex] || test.ranges[0];
      state.detail.valueStd = range.normalLow + (range.normalHigh - range.normalLow) / 2;
      updateSimulator(test, { forceInput: true });
    });
  }

  if (printBtn) printBtn.addEventListener('click', () => window.print());

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const url = location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
        } else {
          const helper = document.createElement('textarea');
          helper.value = url;
          helper.setAttribute('readonly', '');
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          document.body.appendChild(helper);
          helper.select();
          const ok = document.execCommand('copy');
          helper.remove();
          if (!ok) throw new Error('copy failed');
        }
        showToast('پیوند برگهٔ آزمایش کپی شد.');
      } catch (_) {
        showToast('کپی پیوند در این مرورگر در دسترس نیست؛ نشانی صفحه را از نوار مرورگر بردارید.');
      }
    });
  }
}

function setupDetailToc() {
  if (detailTocObserver) {
    detailTocObserver.disconnect();
    detailTocObserver = null;
  }
  const buttons = $$('.detail-toc [data-detail-scroll]');
  if (!buttons.length) return;

  const setActive = (sectionId) => {
    buttons.forEach((button) => {
      if (button.dataset.detailScroll === sectionId) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.detailScroll);
      if (!target) return;
      setActive(button.dataset.detailScroll);
      target.scrollIntoView({
        behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });

  if (!('IntersectionObserver' in window)) return;
  detailTocObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });

  ['result', 'interpretation', 'prepDetail', 'rangeChartSection', 'usesRefs'].forEach((id) => {
    const section = document.getElementById(id);
    if (section) detailTocObserver.observe(section);
  });
}

/* ---------- Search comboboxes and dialogs ---------- */
let heroSearchCtl = null;
let dialogSearchCtl = null;

function handleSearchSelection(item) {
  if (!item) return;
  const searchDialog = $('#searchDialog');
  if (searchDialog && searchDialog.open) searchDialog.close();
  if (heroSearchCtl) heroSearchCtl.hide();
  if (item.type === 'test') {
    if (location.hash === `#test/${item.id}`) route();
    else location.hash = `#test/${item.id}`;
  } else if (item.type === 'package') {
    openPackageDialog(item.id);
  } else if (item.type === 'condition') {
    state.pendingConditionId = item.id;
    if (location.hash === '#prep' && state.view === 'home') route();
    else location.hash = '#prep';
  }
}

function bindCombobox(config) {
  const { input, list, dropdown, clearBtn, prefix, getResults, onSelect, onSubmit, alwaysOpen, emptyMessage, hideOnEscape } = config;
  let results = [];
  let activeIndex = -1;

  function setActive(index) {
    activeIndex = index;
    const options = $$('.search-option', list);
    options.forEach((option, optionIndex) => {
      option.setAttribute('aria-selected', String(optionIndex === activeIndex));
    });
    if (activeIndex >= 0 && options[activeIndex]) {
      input.setAttribute('aria-activedescendant', options[activeIndex].id);
      options[activeIndex].scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function renderResults(rawQuery) {
    const query = String(rawQuery ?? '');
    results = getResults(query);
    if (results.length) {
      list.innerHTML = results.map((item, index) => searchOptionHtml(item, index, prefix)).join('');
    } else {
      list.innerHTML = `<li class="search-empty" role="presentation">${escapeHtml(emptyMessage || 'نتیجه‌ای پیدا نشد.')}</li>`;
    }
    const visible = alwaysOpen || query.trim().length > 0;
    dropdown.hidden = !visible;
    input.setAttribute('aria-expanded', String(visible && results.length > 0));
    setActive(results.length ? 0 : -1);
  }

  function hide() {
    dropdown.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    activeIndex = -1;
  }

  function reset() {
    input.value = '';
    if (clearBtn) clearBtn.hidden = true;
    renderResults('');
  }

  input.addEventListener('input', () => {
    if (clearBtn) clearBtn.hidden = !input.value;
    renderResults(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'ArrowDown') {
      if (!results.length) return;
      event.preventDefault();
      if (dropdown.hidden) {
        renderResults(input.value);
        return;
      }
      setActive((activeIndex + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      if (!results.length) return;
      event.preventDefault();
      setActive(activeIndex <= 0 ? results.length - 1 : activeIndex - 1);
    } else if (event.key === 'Home' && results.length) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End' && results.length) {
      event.preventDefault();
      setActive(results.length - 1);
    } else if (event.key === 'Enter') {
      if (activeIndex >= 0 && results[activeIndex]) {
        event.preventDefault();
        onSelect(results[activeIndex]);
      } else if (onSubmit) {
        event.preventDefault();
        onSubmit(input.value);
      }
    } else if (event.key === 'Escape' && hideOnEscape) {
      event.preventDefault();
      hide();
    } else if (event.key === 'Tab' && !alwaysOpen) {
      hide();
    }
  });

  list.addEventListener('click', (event) => {
    const option = event.target.closest('.search-option');
    if (!option) return;
    const index = Number(option.dataset.searchIndex);
    if (results[index]) onSelect(results[index]);
  });

  list.addEventListener('mousemove', (event) => {
    const option = event.target.closest('.search-option');
    if (!option) return;
    const index = Number(option.dataset.searchIndex);
    if (index !== activeIndex) setActive(index);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.hidden = true;
      renderResults('');
      input.focus();
    });
  }

  return { render: () => renderResults(input.value), reset, hide, activeItem: () => (activeIndex >= 0 ? results[activeIndex] : null) };
}

function submitLibraryQuery(rawQuery) {
  const query = String(rawQuery ?? '').trim();
  if (!query) return;
  state.library.query = query;
  state.library.filter = 'all';
  state.library.quickFilters.clear();
  state.library.letter = 'all';
  state.library.packageId = null;
  state.library.visibleCount = 6;
  const input = $('#librarySearchInput');
  if (input) input.value = query;
  if ($('#searchDialog')?.open) $('#searchDialog').close();
  if (heroSearchCtl) heroSearchCtl.hide();
  renderLibrary();
  if (location.hash === '#tests') route();
  else location.hash = '#tests';
}

function submitHeroQuery(rawQuery) {
  const query = String(rawQuery ?? '').trim();
  if (!query) return;
  if (normalizeText(query) === 'کبد چرب' || normalizeText(query) === 'کبدچرب') {
    openPackageDialog('fatty-liver');
    return;
  }
  submitLibraryQuery(query);
}

function runQuickSearch(query) {
  const heroInput = $('#heroSearchInput');
  if (heroInput) heroInput.value = query;
  if (heroSearchCtl) heroSearchCtl.hide();
  if (normalizeText(query) === 'کبد چرب' || normalizeText(query) === 'کبدچرب') {
    openPackageDialog('fatty-liver');
    return;
  }
  submitLibraryQuery(query);
}

function openSearchDialog() {
  const dialog = $('#searchDialog');
  if (!dialog) return;
  if (!dialog.open) dialog.showModal();
  if (dialogSearchCtl) dialogSearchCtl.reset();
  const input = $('#dialogSearchInput');
  if (input) window.setTimeout(() => input.focus(), 20);
}

/* ---------- Routing and view switching ---------- */
function setActiveNav(section) {
  $$('.primary-nav a').forEach((link) => {
    const active = link.dataset.nav === section;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

const TAB_SECTIONS = {
  home: ['home', 'paths'],
  atlas: ['atlas'],
  tests: ['tests'],
  packages: ['packages'],
  prep: ['prep'],
  data: ['data'],
  calculators: ['calculators']
};

const TAB_TITLES = {
  home: 'آزمایش‌نامه | دانشنامهٔ تصویری آزمایش‌های پزشکی',
  atlas: 'نقشهٔ بدن | آزمایش‌نامه',
  tests: 'کتابخانهٔ آزمایش‌ها | آزمایش‌نامه',
  packages: 'پکیج‌های چکاپ | آزمایش‌نامه',
  prep: 'راهنمای آماده‌سازی | آزمایش‌نامه',
  data: 'داده‌ها در یک نگاه | آزمایش‌نامه',
  calculators: 'خطرسنجی و KPI | آزمایش‌نامه'
};

function showTab(tabId) {
  const tab = Object.prototype.hasOwnProperty.call(TAB_SECTIONS, tabId) ? tabId : 'home';
  const visible = TAB_SECTIONS[tab];
  Object.values(TAB_SECTIONS).flat().forEach((sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) section.hidden = !visible.includes(sectionId);
  });
  setActiveNav(tab);
  document.body.dataset.tab = tab;
  document.title = TAB_TITLES[tab] || TAB_TITLES.home;
  window.scrollTo({ top: 0, behavior: 'auto' });
  window.requestAnimationFrame(() => Charts.resizeAll());
}

function showHome(tabId = 'home') {
  const home = $('#homeView');
  const detail = $('#detailView');
  if (!home || !detail) return;
  state.view = 'home';
  state.selectedTestId = null;
  home.hidden = false;
  detail.hidden = true;
  detail.innerHTML = '';
  Charts.dispose('detailGauge');
  Charts.dispose('detailRange');
  document.title = 'آزمایش‌نامه | دانشنامهٔ تصویری آزمایش‌های پزشکی';
  if (!state.homeRendered) {
    renderHome();
    state.homeRendered = true;
  }
  showTab(tabId);
}

function showDetail(id) {
  const test = getTest(id);
  if (!test) {
    location.hash = '#home';
    return;
  }
  const home = $('#homeView');
  const detail = $('#detailView');
  if (!home || !detail) return;
  state.view = 'detail';
  state.selectedTestId = id;
  document.body.dataset.tab = 'detail';
  const firstRange = test.ranges[0];
  state.detail = {
    rangeIndex: 0,
    valueStd: defaultValueForRange(firstRange, displayDecimals(test, firstRange)),
    useSI: false
  };
  home.hidden = true;
  detail.hidden = false;
  renderDetail(test);
  document.title = `${test.nameFa} (${test.abbr}) | آزمایش‌نامه`;
  setActiveNav('');
  window.scrollTo({ top: 0, behavior: 'auto' });
  const heading = $('h1', detail);
  if (heading) heading.focus({ preventScroll: true });
}

function route() {
  $$('dialog[open]').forEach((dialog) => dialog.close());
  const raw = location.hash.replace(/^#/, '');
  if (raw.startsWith('test/')) {
    let id = '';
    try { id = decodeURIComponent(raw.slice(5)); } catch (_) { id = ''; }
    if (getTest(id)) {
      showDetail(id);
      return;
    }
  }
  const requested = raw === '' || raw === 'home' || raw === 'paths' ? 'home' : raw;
  const tab = Object.prototype.hasOwnProperty.call(TAB_SECTIONS, requested) ? requested : 'home';
  if (state.view !== 'home') showHome(tab);
  else showTab(tab);

  if (tab === 'prep' && state.pendingConditionId) {
    window.requestAnimationFrame(() => {
      const details = document.getElementById(`condition-${state.pendingConditionId}`);
      if (details) {
        details.open = true;
        details.scrollIntoView({ behavior: reducedMotionQuery.matches ? 'auto' : 'smooth', block: 'center' });
        const summary = $('summary', details);
        if (summary) summary.focus({ preventScroll: true });
      }
      state.pendingConditionId = null;
    });
  }

  // #home points at the hero, below the owner band. Pull the view back to the
  // document top after native anchor scrolling so the owner band stays visible.
  if (tab === 'home' && (location.hash === '' || location.hash === '#home')) {
    window.requestAnimationFrame(() => {
      if (document.body.dataset.tab === 'home') window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }
}

function renderHome() {
  fillPathCounts();
  renderHeroPlate();
  renderAtlas();
  renderLibrary();
  renderPackages();
  renderPrepTimeline();
  renderConditions();
  renderAnalytics();
}

function fillPathCounts() {
  const counts = {
    packages: `${faNum(TEST_PACKAGES.length)} پکیج`,
    tests: `${faNum(LAB_TESTS.length)} آزمایش`,
    atlas: `${faNum(ORGAN_SYSTEMS.length)} اندام · ${faNum(CATEGORIES.length)} نوع`
  };
  $$('[data-path-count]').forEach((element) => {
    element.textContent = counts[element.dataset.pathCount] || '';
  });
}

/* ---------- Event wiring ---------- */
function installDialogFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  $$('dialog[closedby="any"]').forEach((dialog) => {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => { pressedOutside = isOutside(event); });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) dialog.close();
    });
  });
}

function bindStaticEvents() {
  $$('[data-set-aud]').forEach((button) => {
    button.addEventListener('click', () => setAudience(button.dataset.setAud));
  });

  $$('[data-toggle-elder]').forEach((button) => {
    button.addEventListener('click', () => setElderMode(!isElderMode()));
  });

  $$('[data-plate-index]').forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.plateIndex);
      if (!Number.isFinite(index)) return;
      state.plateIndex = index;
      renderHeroPlate();
    });
  });

  $$('[data-atlas-mode]').forEach((button) => {
    button.addEventListener('click', () => setAtlasMode(button.dataset.atlasMode));
  });
  $$('[data-browse-mode]').forEach((button) => {
    button.addEventListener('click', () => setLibraryBrowseMode(button.dataset.browseMode));
  });

  $$('[data-quick-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.quickFilter;
      if (state.library.quickFilters.has(key)) state.library.quickFilters.delete(key);
      else state.library.quickFilters.add(key);
      state.library.visibleCount = 6;
      renderLibrary();
    });
  });

  const librarySearch = $('#librarySearchInput');
  if (librarySearch) {
    librarySearch.addEventListener('input', () => {
      state.library.query = librarySearch.value;
      state.library.packageId = null;
      state.library.visibleCount = 6;
      renderLibrary();
    });
  }

  const libraryFilters = $('#libraryFilters');
  if (libraryFilters) {
    libraryFilters.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter-key]');
      if (!button) return;
      state.library.packageId = null;
      applyLibraryFilter(button.dataset.filterKey, state.library.browseMode, { fresh: false, scroll: false });
    });
  }

  const azBar = $('#azBar');
  if (azBar) {
    azBar.addEventListener('click', (event) => {
      const button = event.target.closest('[data-az]');
      if (!button || button.disabled) return;
      state.library.letter = button.dataset.az;
      state.library.packageId = null;
      state.library.visibleCount = 6;
      renderLibrary();
    });
  }

  const clearFiltersBtn = $('#clearFiltersBtn');
  if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', () => resetLibraryFilters());
  const emptyResetBtn = $('#emptyResetBtn');
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', () => {
      resetLibraryFilters();
      librarySearch?.focus({ preventScroll: true });
    });
  }
  const loadMore = $('#loadMoreTests');
  if (loadMore) {
    loadMore.addEventListener('click', () => {
      const previousCount = $$('.test-card', $('#testsGrid')).length;
      state.library.visibleCount += 6;
      renderLibrary();
      const links = $$('.test-card-link', $('#testsGrid'));
      if (links[previousCount]) {
        links[previousCount].scrollIntoView({ block: 'nearest', behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
        links[previousCount].focus({ preventScroll: true });
      }
    });
  }

  const packageFilters = $('#packageFilters');
  if (packageFilters) {
    packageFilters.addEventListener('click', (event) => {
      const button = event.target.closest('[data-package-category]');
      if (!button) return;
      state.packageCategory = button.dataset.packageCategory;
      state.packageVisibleCount = 5;
      renderPackages();
    });
  }

  const loadMorePackages = $('#loadMorePackages');
  if (loadMorePackages) {
    loadMorePackages.addEventListener('click', () => {
      state.packageVisibleCount += 5;
      renderPackages();
    });
  }

  const conditionFilters = $('#conditionFilters');
  if (conditionFilters) {
    conditionFilters.addEventListener('click', (event) => {
      const button = event.target.closest('[data-condition-category]');
      if (!button) return;
      state.conditionCategory = button.dataset.conditionCategory;
      renderConditions();
    });
  }

  const openMenuBtn = $('#openMenuBtn');
  const mobileMenu = $('#mobileMenu');
  if (openMenuBtn && mobileMenu) {
    openMenuBtn.addEventListener('click', () => {
      if (!mobileMenu.open) mobileMenu.showModal();
    });
  }

  const openSearchBtn = $('#openSearchBtn');
  if (openSearchBtn) openSearchBtn.addEventListener('click', openSearchDialog);

  const heroForm = $('#heroSearchForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $('#heroSearchInput');
      if (!input) return;
      const query = input.value.trim();
      if (!query) {
        input.focus();
        return;
      }
      if (heroSearchCtl) heroSearchCtl.hide();
      submitHeroQuery(query);
    });
  }

  $$('[data-quick-search]').forEach((button) => {
    button.addEventListener('click', () => runQuickSearch(button.dataset.quickSearch));
  });

  $$('[data-dialog-search]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = $('#dialogSearchInput');
      if (!input) return;
      input.value = button.dataset.dialogSearch;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    });
  });

  $$('[data-focus-library-search]').forEach((link) => {
    link.addEventListener('click', () => {
      window.setTimeout(() => {
        $('#librarySearchInput')?.focus({ preventScroll: true });
      }, reducedMotionQuery.matches ? 0 : 450);
    });
  });

  // Document-level delegation for generated controls.
  document.addEventListener('click', (event) => {
    const closeDialogBtn = event.target.closest('[data-close-dialog]');
    if (closeDialogBtn) {
      const dialog = closeDialogBtn.closest('dialog');
      if (dialog) dialog.close();
      return;
    }

    const openTestBtn = event.target.closest('[data-open-test]');
    if (openTestBtn) {
      event.preventDefault();
      const dialog = openTestBtn.closest('dialog');
      const id = openTestBtn.dataset.openTest;
      const go = () => {
        if (location.hash === `#test/${id}`) route();
        else location.hash = `#test/${id}`;
      };
      if (dialog) {
        dialog.close();
        window.requestAnimationFrame(go);
      } else {
        go();
      }
      return;
    }

    const openPackageBtn = event.target.closest('[data-open-package]');
    if (openPackageBtn) {
      event.preventDefault();
      openPackageDialog(openPackageBtn.dataset.openPackage);
      return;
    }

    const packageAction = event.target.closest('[data-package-action]');
    if (packageAction) {
      const dialog = packageAction.closest('dialog');
      const packageId = dialog?.dataset.packageId;
      if (packageId) applyPackageTests(packageId);
      return;
    }

    const mobileLink = event.target.closest('[data-mobile-nav]');
    if (mobileLink) {
      const menu = $('#mobileMenu');
      if (menu && menu.open) menu.close();
    }
  });

  // Re-run routing when the user clicks the current hash again.
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (href && href === location.hash) {
      event.preventDefault();
      route();
    }
  });

  const searchDialog = $('#searchDialog');
  if (searchDialog) {
    searchDialog.addEventListener('close', () => {
      if (dialogSearchCtl) dialogSearchCtl.reset();
    });
  }

  window.addEventListener('hashchange', route);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => Charts.resizeAll(), 120);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => Charts.resizeAll()).catch(() => {});
  }

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
    const openDialogs = $$('dialog[open]');
    const canOpenSearch = !openDialogs.length || (openDialogs.length === 1 && openDialogs[0].id === 'searchDialog');
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.isComposing && canOpenSearch) {
      event.preventDefault();
      openSearchDialog();
    } else if (event.key === '/' && !typing && !event.isComposing && !openDialogs.length) {
      event.preventDefault();
      openSearchDialog();
    }
  });
}

function init() {
  const elderOn = readStoredElder();
  document.documentElement.dataset.elder = elderOn ? 'on' : 'off';
  state.audience = readStoredAudience();
  if (elderOn && state.audience !== 'public') {
    state.audience = 'public';
    try { localStorage.setItem('medlab_aud', 'public'); } catch (_) { /* storage may be blocked */ }
  }
  document.documentElement.dataset.aud = state.audience;
  $$('[data-set-aud]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.setAud === state.audience));
  });
  $$('[data-toggle-elder]').forEach((button) => {
    button.setAttribute('aria-pressed', String(elderOn));
  });
  updateAudienceFlag();

  installDialogFallback();
  bindStaticEvents();

  heroSearchCtl = bindCombobox({
    input: $('#heroSearchInput'),
    list: $('#heroSearchList'),
    dropdown: $('#heroSearchResults'),
    clearBtn: $('#heroSearchClear'),
    prefix: 'hero-search',
    getResults: (query) => (query.trim() ? searchAll(query) : []),
    onSelect: handleSearchSelection,
    onSubmit: null,
    alwaysOpen: false,
    emptyMessage: 'نتیجه‌ای پیدا نشد. Enter را بزنید تا در کتابخانه جست‌وجو شود.',
    hideOnEscape: true
  });
  if (heroSearchCtl) heroSearchCtl.hide();

  dialogSearchCtl = bindCombobox({
    input: $('#dialogSearchInput'),
    list: $('#dialogSearchList'),
    dropdown: $('#dialogSearchResults'),
    clearBtn: $('#dialogSearchClear'),
    prefix: 'dialog-search',
    getResults: (query) => (query.trim() ? searchAll(query) : defaultSearchResults()),
    onSelect: handleSearchSelection,
    onSubmit: (query) => submitLibraryQuery(query),
    alwaysOpen: true,
    emptyMessage: 'چیزی پیدا نشد. نام دیگری را امتحان کنید یا از پیشنهادهای سریع استفاده کنید.',
    hideOnEscape: false
  });
  dialogSearchCtl.reset();

  renderHome();
  state.homeRendered = true;
  route();

  const ensureHomeTop = () => {
    if (document.body.dataset.tab === 'home' && (location.hash === '' || location.hash === '#home')) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };
  if (document.readyState === 'complete') ensureHomeTop();
  else window.addEventListener('load', ensureHomeTop, { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
