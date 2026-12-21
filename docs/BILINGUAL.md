# Bilingual Persian / English layer

The bilingual feature is implemented only in the repository-root site, the single active UI. The former version 1 baseline was removed on client request (2026-12-21).

## Switch and persistence

- Header flag switch and mobile-menu switch: **Iran flag** (`assets/icons/flags/ir.svg`) for فارسی, **Great Britain flag** (`assets/icons/flags/gb.svg`) for English. Both are SVG assets vendored from [HatScripts/circle-flags](https://github.com/HatScripts/circle-flags) (MIT; `assets/icons/flags/circle-flags-LICENSE.txt`).
- `localStorage.medlab_lang` stores `fa` (default) or `en`. The switch writes the value and reloads; the current hash is preserved. `?lang=en|fa` is supported for QA and updates the query on switch.
- An inline head script sets `html lang="en" dir="ltr"` before CSS for returning English users, avoiding a direction flash. `js/i18n.js` repeats the state and exposes `window.MedLabI18N`.
- No redesign: the existing header, cards, tabs, detail sheet, charts, calculators and AI widget use the same classes and tokens. English mode mirrors through the existing logical CSS properties.

## Files and load order

```
js/data.js, clinical-meta.js, packages-conditions.js, catalog-meta.js
js/en-ui.js                 window.EN_UI (497 exact strings) + EN_UI_PATTERNS (92 anchored regexes)
js/en-data-tests.js         window.EN_DATA_TESTS { tests, meta } — 18 + 18 overlays
js/en-data-packages.js      window.EN_DATA_PACKAGES — packages, categories, conditions, timeline, tube guide, checkup panels, organs
js/i18n.js                  language state, dataset overlay, static/dynamic DOM translation, number fallback
js/charts.js, app.js, tools.js
```

All asset URLs in `index.html` use a version query for cache-busting after this change.

## Dataset overlay

- Overlays are sparse and keyed by stable ids (or index for arrays without ids such as `PREP_TIMELINE`). `i18n.js` deep-merges them into the existing dataset objects **before** `app.js` renders and before the search index is built.
- Tests: all Persian leaves in `LAB_TESTS` and `TEST_AUDIENCE_META` were translated (731 leaves), preserving array lengths, ids, units, numeric values, LOINC/CPT, references, SVG/color fields and `nameEn`. In English, `nameFa` becomes the primary English name and the duplicate `.test-en` / `.detail-en` lines are hidden.
- Packages/conditions: 435 translated leaves across `TEST_PACKAGES`, package/condition categories, `PREP_TIMELINE`, `SPECIAL_CONDITIONS`, `TEST_SPECIAL_CONDITIONS`, `TUBE_GUIDE`, `CHECKUP_PANELS`, `ORGAN_SYSTEMS`, `CATEGORIES`; structure, ids, arrays and non-text fields preserved.
- Persian mode does not apply overlays, so original copy remains unchanged.

## UI translation

- Static `index.html` copy plus JS-rendered UI strings are translated by `EN_UI` exact entries and anchored `EN_UI_PATTERNS` (counts, pagination, status messages, ARIA labels). In English mode a `MutationObserver` translates newly rendered text nodes and `aria-label` / `title` / `placeholder` / `data-tooltip` / `alt` attributes. It skips scripts, styles, textareas and `[data-i18n-skip]`.
- No string replacement is applied to user input; inputs hold values, not text nodes. Dataset overlays run first, then the UI layer translates remaining Persian UI labels.
- Persian digits in English mode are converted to Latin digits (including static numeric labels); Persian comma/decimal separators are normalized in English.
- The calculators and AI demo also have source-level English branches (`L(fa, en)`) for dynamic result sentences and demo answers, because those strings contain runtime values and are not suitable for exact-text lookup.
- `faNum`, `faDecimal`, `persianizeText` return Latin digits in English mode; `persianizeNumbers` becomes a no-op. `Charts.toFa/formatFa` and chart tooltips are language-aware. Chart option JSON was checked for Persian leakage.

## Fonts and direction

- The self-hosted **FaNum** builds map ASCII digits to Persian-shaped glyphs. English mode therefore overrides `--f-display` and `--f-body` with a Latin system stack (`Segoe UI`, Tahoma, Arial, sans-serif); Persian mode keeps IRANSansWeb. IBM Plex Mono stays for codes/units. This was required to make English digits render as Latin digits.
- `html lang`/`dir` switches to `en`/`ltr`. Existing logical CSS properties mirror the header, nav, cards, aside, TOC, AI popover and launcher. The result slider stays explicitly `dir="ltr"` in both languages so its track matches the D3 range marker.
- Header fits at 1440×900 and 1280px in both modes with no horizontal overflow.

## QA evidence (2026-12-21)

- English mode: 7 tabs + 18 test sheets scanned for visible Persian text and Persian `aria-label`/`title`/`placeholder`/`data-tooltip` attributes → **0 remaining**; 18/18 default gauge/chart/status smoke checks pass; no horizontal overflow.
- English calculators: FIB-4 1.38 Indeterminate, Framingham 7.2% Low, BMI 22.9 Normal weight, eGFR 92 G1 — all English result cards, no Persian leakage.
- English AI widget: both samples animate and produce English dataset-backed answers with no Persian text/attributes; disclaimer and action buttons translated.
- English search dialog and package dialog: no Persian leakage.
- ECharts option JSON on data tab: no Persian strings; chart canvas uses Latin digits in English.
- Language switch: `?lang=en` → فارسی flag reloads with `lang=fa dir=rtl` and Persian copy; back to English restores `lang=en dir=ltr`; hash stays `#home`; active flag `aria-pressed` updates.
- Persian regression: 7 tabs, home H1, hero plate (Persian digits), CBC detail (English lab-report name visible again), FIB-4 Persian result and AI demo Persian answer all preserved; 0 console errors.
- Axe WCAG 2A/AA/21A/AA: 0 violations on English home, tests, calculators, CBC detail. Previous Persian runs remain clean.
- Specialist-domain filter labels are bilingual: `getAtlasItems('specialty')` returns Persian or English domain names by `MEDLAB_LANG`; `EN_UI` adds «بر اساس تخصص» → By specialty and «همهٔ حوزه‌ها» → All specialties. English specialty chips/counts show no Persian text/attributes.
