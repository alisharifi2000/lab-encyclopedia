# Project Instructions — آزمایش‌نامه / MedLab Atlas

These instructions apply to the whole repository. Read `DESIGN.md` before changing UI.

## Current state

- `UI/version2/` is the single active UI. The former `UI/version1/` baseline and its archive were removed on client request (2026-12-21); do not recreate them.
- `UI/version2/` is the active redesign: static vanilla HTML/CSS/JS, Persian RTL, desktop-first at 1440×900.
- **UI freeze (client instruction):** the client explicitly said the current page is perfect and not to change it. Do not apply the unused “Clinical Atlas Index” redesign blueprint in `docs/SENIOR_REVIEW_LOG.md` unless the client explicitly asks. Keep existing page structure, palette, home hero+paths, tabs, and load-more behavior.
- New approved additions after the freeze: a floating static «از هوش مصنوعی بپرسید» demo (non-modal popover on every page), a seventh tab «خطرسنجی» (`#calculators`) with FIB-4/Framingham/BMI/eGFR, and «روش جدید آزمایش» badges on hs-Troponin I and hs-CRP. Keep these inside the approved visual language.
- Bilingual Persian/English layer is implemented: header/mobile flag switch (Iran `ir.svg` for fa, Great Britain `gb.svg` for en; circle-flags MIT), persisted in `localStorage.medlab_lang`. English uses `lang=en`, `dir=ltr`, Latin digits and a Latin font stack; Persian default is unchanged. Architecture/QA: `docs/BILINGUAL.md`.
- Root docs: `DESIGN.md` (design system), `README.md` (overview), `docs/SENIOR_REVIEW_LOG.md` (advisor ledger).

## Stack and constraints

- No framework, no bundler, no backend, no package install required. Open with a static server:
  `python -m http.server 8766 --bind 127.0.0.1 --directory UI/version2`
- External scripts: pinned `d3@7.9.0` and `echarts@5.5.1` from jsDelivr. Google Fonts only for `IBM Plex Mono`.
- Persian font is self-hosted IRANSansWeb FaNum (`css/fonts.css`, `assets/fonts/`). Do not replace it with Inter/Vazirmatn/Noto. IBM Plex Mono is for Latin labels/abbreviations/codes only.
- Dataset lives in `UI/version2/js/{data,clinical-meta,packages-conditions}.js` (inherited from the original baseline; the v1 directory is removed). Do not invent medical values, reviewers, prices, or claims.
- `js/catalog-meta.js` holds derived presentation metadata (organ-to-test mapping, aliases, category palette, plate samples, condition icons). Keep it derived, not a second clinical dataset.

## Design rules

- Use tokens from `css/tokens.css`; never add raw hex/rgb colors to `css/styles.css` (grep for `#[0-9a-f]` should stay empty). Shadows/overlays are tokenized.
- No page gradients, no emoji icons, no purple/violet category colors, no copying Mayo/Aramesh branding. The only gradients allowed are tiny SVG shading stops inside the specimen-tube illustration.
- Icons: Lucide (ISC) via inline symbols in `index.html` + `assets/icons/lucide-sprite.svg`; license `LICENSES/lucide-ISC.txt`. Do not reintroduce emoji or a custom hand-drawn icon set. Existing symbol IDs (`icon-search`, `icon-tube`, etc.) must stay stable.
- Organ/lab glyphs: Health Icons filled 24px (CC0 1.0) in a second inline sprite (`#hi-*`, `.organ-icon`) + `assets/icons/healthicons-sprite.svg` and `assets/icons/healthicons/`; mapping in `js/catalog-meta.js` (`CATEGORY_ICON_MAP`, `ORGAN_ICON_MAP`, `HEALTH_ICON_IDS`). Use only in existing icon slots; `categoryMark()` falls back to the dot when a symbol is absent. Never apply `.icon` stroke rules to these filled glyphs; `.organ-icon` overrides fill/stroke/max sizes. Credits: `assets/ICON_SOURCES.md`, `docs/ASSET_SOURCES.md`, `THIRD_PARTY_LICENSES.md`.
- Editorial academic style: warm paper, hairline rules, numbered section indexes, ink-blue specimen plate, teal clinical accent, magenta highlight/reference tick, amber borderline, red critical. Minimal shadows.
- Hero H1: IRANSans weight 800, `--fs-display`, line-height 1.3, two lines at 1440. Section H2 uses `--fs-h2`. Do not raise weight 900 for H1; weight 900 is the brand lockup.
- Use logical properties for RTL. Isolate Latin codes/units with `dir="ltr"`/`lang="en"`/`<bdi>`.
- Persian digits in Persian copy, values, counts, ranges, chart labels, tooltips. `persianizeNumbers(root)` handles rendered DOM; chart formatters in `js/charts.js` must localize canvas text explicitly (`toFa`/`formatFa`). English titles, references, and abbreviations like `HbA1c` keep standard Latin notation. Input value uses `type="text" inputmode="decimal"` and parses Persian/Latin digits, `٫`, `.`, `,`.
- **English lab-report names are intentionally prominent:** `.test-en` on cards (IRANSans 600, 0.82rem, ink-blue, 2-line clamp, LTR) and `.detail-en` on test detail (IRANSans 700, ink-blue, 0.95–1.12rem, LTR). Do not demote them back to tiny muted mono text. Keep Persian as the primary title.
- **Test-card layout (do not regress):** `testCardHtml()` uses `.test-card-top` with only abbreviation + category; `.tc-title` with fixed 2-line title slot + `.test-en` (hidden in English); `.test-summary` 3-line slot; one inset `.tc-range` with range header, D3 glyph and pro-only one-line `.test-pro-fact` (hairline + magenta dot; full value in DOM + `title`, no magenta filled strip); `.tc-tags` only when present (public: modern badge in top row; pro: modern badge + quiet mono `.tc-loinc`); `.tc-foot` with `.tc-meta` + `.test-open` text CTA. Title/English/summary/footer reserves use `--lh-title`, `--lh-en`, `--lh-sum` and equalize all cards per mode (1440: fa public 419px, fa pro 497px, en public 382px, en pro 460px). Do not reintroduce top-row LOINC pill/critical magenta box or remove reserved slots.
- **Audience accent tokens:** public mode = teal (`--aud-accent: var(--c-teal-700)`), specialist = cobalt (`--c-cobalt-800: #1B4F72` + cobalt tint/plate override in `html[data-aud='pro']`). Use `var(--aud-accent)` / `--aud-tint` / `--aud-contrast` for audience-colored active controls, not hardcoded teal/blue. `#audienceFlagText` shows the active mode in the hero kicker.
- Icon sprite lives at the top of `index.html`; use `<svg class="icon"><use href="#icon-…"></use></svg>`. No emoji.
- Logo assets: `assets/logo-mark.svg` (light), `logo-mark-inverse.svg` (dark footer), `favicon.svg`, `logo.svg`. Keep the tube/ring/range-tick concept.
- `css/tools.css` and `js/tools.js` hold the new tools layer. They use only existing tokens (no raw hex/rgb). Do not change `.icon`/`.organ-icon` rules; `.method-badge` is amber and uses the portal tooltip.
- `MODERN_METHODS` in `js/catalog-meta.js` contains only `trop` and `crp`. Do not re-add `hba1c` to the “new method” badge set. Badge label is «روش جدید آزمایش»; tooltips include physician/emergency caveats. `app.js` adds `modernBadgeHtml()` to cards/detail hero and a visible `.urgent-note` for troponin detail.
- Bilingual load order: `en-ui.js` + `en-data-tests.js` + `en-data-packages.js` + `i18n.js` before `charts.js`/`app.js`/`tools.js`. `i18n.js` applies English overlays to dataset objects before render, sets html lang/dir, translates static/dynamic UI text & attributes through `EN_UI`/`EN_UI_PATTERNS`, and normalizes Persian digits to Latin in English. Do not remove the `?v=` cache-busting query on CSS/JS tags when changing assets.
- English font override (`html[lang='en']` in `tools.css`) is intentional: the self-hosted FaNum builds render ASCII digits as Persian glyphs. Do not force IRANSansWeb for English text/digits. `.test-en`/`.detail-en` are hidden in English because the primary name is already English; keep the prominent English names in Persian mode.

## Information architecture (do not regress)

- Seven tabs with hash routes: `#home` (hero + three paths), `#packages`, `#tests`, `#atlas`, `#prep`, `#data`, `#calculators`. Detail route: `#test/<id>`. The AI widget is not a tab; it is a fixed launcher + non-modal `<dialog popover="manual" role="dialog" aria-modal="false">` outside `main`.
- Only one tab panel is visible at a time; home shows `#home` + `#paths`. `showTab()` in `js/app.js` owns panel visibility, nav `aria-current="page"`, title, scroll-to-top, and chart resize.
- Three required access paths: packages, search, category/organ. Header order: خانه · پکیج‌های چکاپ · آزمایش‌ها · نقشهٔ بدن · آماده‌سازی · داده‌ها · خطرسنجی.
- Library specialist filter: `SPECIALTY_CATEGORIES` / `SPECIALTY_TEST_IDS` in `catalog-meta.js` is derived multi-membership metadata for the tests page's third browse mode (`data-browse-mode="specialty"`). `setLibraryBrowseMode()` handles type/organ/specialty; the atlas page stays organ/type (`setAtlasMode()`), and `state.atlasMode` must never become specialty. Domain names are included in search haystacks; Genetics/Microbiology intentionally have 0 tests and must not be populated with invented tests.
- Owner-organization band: outside `main`, **above the header** in `index.html`, `.landing-owners` / `#owners` is shown only on home via `body[data-tab='home'] .landing-owners { display:block }`. Label «مالک و تولیدکننده» / OWNED AND PUBLISHED BY; flat `.owners-row` list with TUMS first and EMRI second, logical divider, original colors/crop, no cards. Sizes: 80px TUMS / 76px EMRI at 1440; 64/60 ≤1100; 52/48 ≤720; 44 ≤380. English shows small `EMRI · TUMS` caption; alt text switches via `i18n.js` exact entries. Client states these organizations own the platform; do not call them neutral partners or add invented URLs/claims. `TAB_SECTIONS.home` is back to `['home','paths']`.
- Elder-friendly mode: opt-in `medlab_elder` (`on|off`), early applied by the head inline script and `init()`; `setElderMode()` sets `html[data-elder]`, updates `[data-toggle-elder]` aria-pressed, hides the audience switch and forces public. Normal mode must remain visually unchanged. CSS block in `tools.css`: 19px root, hides plate/kickers/mono labels/AI launcher/library quick/browse/A–Z rows/tags/English secondary names; tests grid 2 columns, calculator single-column. Toggle labels/title and toast strings are translated in `i18n.js`. `docs/ELDER_FRIENDLY.md`.
- Detail sections use buttons with `data-detail-scroll` + `scrollIntoView`; never raw `#result` anchors because `#…` is the router namespace.
- `route()` closes open dialogs and handles malformed test IDs safely. Unknown hashes fall back to home.

## Interaction and accessibility rules

- Use native `<dialog>` with `showModal()`, `closedby="any"`, `aria-labelledby`, visible close button, `overscroll-behavior: contain` on modal/backdrop. No manual focus trap. `installDialogFallback()` handles browsers without `closedBy`.
- Search uses `bindCombobox()` for hero and dialog: `role=combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `role=listbox/option`, `aria-selected`, Arrow/Home/End/Enter, IME composition guard. Keep IDs unique via prefix (`hero-search`, `dialog-search`).
- Global shortcuts: `Ctrl/Cmd+K` and `/`; ignore while typing, composing, or when another modal is open. `/` must not fire in inputs/textareas/selects/contenteditable.
- Tab panels use `[hidden]`; CSS has `[hidden]{display:none!important}`. Focus ring is `:focus-visible` (3px magenta on light, teal on search fields, SVG stroke fallback). Reduced motion is required.
- Sticky aside is keyboard-scrollable (`tabindex="0"`) and bounded to the viewport; detail TOC is sticky under the header and uses IntersectionObserver.
- Organ atlas uses `assets/anatomy-body.svg` (adapted from MIT Body Atlas; licenses in `assets/anatomy-*` and `assets/ANATOMY_SOURCE.md`) with an `<img class="anatomy-figure">` plus D3 overlay `<svg class="anatomy-overlay" role="group">`; hotspots are numbered external markers with leader lines/target dots at `[markerX, markerY, targetX, targetY]` coordinates. Keep the text list as the keyboard-friendly alternative. Do not revert to the old schematic body outline or remove attribution.
- Interactive SVGs (atlas overlay, radial donut) use `role="group"` with `<title>` because they contain focusable links; do not switch them to `role="img"`. Non-interactive chart SVGs/containers use `role="img"` + dynamic `aria-label`.
- Ask-AI widget: static demo only, no network/LLM/storage; answers are built from local dataset objects and clearly disclaimed. Three samples: liver (primary lab-report button → `#test/lft`), FBS 118 (inline `.ai-range-viz` range chart with bands/marker/legend and `role="img"` aria-label), hard (multi-turn 2 user + 2 assistant; ends with complex-issue message + `.ai-support-card` with placeholder `SUPPORT_PHONE` and emergency note). Header/disclaimer/chips/footer stay pinned; only `.ai-transcript` scrolls and auto-follows only within 40px of bottom. Typing/dots respect `prefers-reduced-motion`; reduced motion renders all turns instantly. Escape/outside click/hash change/action click close it and restore launcher focus. Do not add a real API key or a fake “online” claim. Do not invent a support number; replace `SUPPORT_PHONE` in `js/tools.js` only with the owner-approved official number (set `tel` for a dial link).
- Calculators: client-side only; normalize Persian/Arabic/Latin digits and separators before parsing; invalid input must clear previous result and show inline `role="alert"`. Public result uses three `.calc-insight-card` blocks (At a glance / What it does not mean / Typical next step), active scale legend (`aria-current`, visible «نتیجهٔ شما»), Framingham `.calc-people` 10×10 pictograph (filled vs outlined; exact risk in role=img label), and `.calc-related` test chips/package button from `CALC_RELATED` using existing dataset IDs only (max 4 chips; hedged educational wording; no troponin/CRP suggestions). Pro result uses four `.calc-pro-section` cards: Model & calculation (formula + Framingham coefficients), Thresholds, Validity/limitations, Reference. Do not add imperative test/treatment wording or new clinical values; formulas/cutoffs are documented in `docs/CLINICAL_TOOLS.md`. Senior-reviewed mappings are in `js/tools.js` `CALC_RELATED`; validate IDs if adding. eGFR uses rounded value consistently; FIB-4 age ≥65 threshold 2.0 unchanged. Mobile ≤520 hides header `.audience-switch` (still in mobile menu) to prevent overflow.
- Language switch uses `[data-set-lang]` buttons; `MedLabI18N.switchLanguage` writes `medlab_lang` and reloads, preserving the hash. Do not put language in the hash. Dynamic strings with runtime values (calculator results, AI answers) use source-level `L(fa, en)`; static/dataset UI uses translation files. After adding any visible string, run the English leakage scan.
- Simulator: `updateSimulator(test, {forceInput:true})` when the unit toggle/range group/reset changes; do not overwrite the field while the user is typing unless forced. Keep `aria-invalid` for unparseable non-empty input. Gauge has no pointer; center overlay + D3 strip marker carry exact value.
- Result slider `#simSlider` must keep `dir="ltr"` + CSS `direction: ltr` so its left-to-right numeric track matches the D3 strip marker (`scaleLinear().range([pad, width-pad])`). Regression check: clicking 80% of the track width should set a high value and place the marker near 80% of the strip for all 18 tests.
- Test-card direction/accessibility: arrows flip only via `html[dir='ltr'] .test-open .icon { transform: scaleX(-1) }`; reference values/abbr/LOINC use `dir="ltr"`/`unicode-bidi: isolate`; card focus outline is inset (`outline-offset: -3px`) because `.test-card` clips overflow; single-column ≤820px resets title/English/summary/footer min-heights to 0. Keep `.test-en` display:none in English mode, not visibility hidden.
- Test detail H1 receives programmatic focus on route change for screen-reader context; `.detail-hero h1:focus/:focus-visible { outline:none }` is intentional for that non-interactive heading. Do not remove focus rings from links, buttons, or inputs.
- No synthetic population curves. Only show dataset ranges; no fake normal distribution.

## Medical and localization safety

- Public mode: plain summary, when to seek care, lifestyle tip, result explanation, prep. Pro mode: LOINC/CPT, critical low/high, interference, reflex, SI toggle, rejection notes, technical card. Default public; persist `medlab_aud` with try/catch.
- Do not claim clinical review or invent a reviewer. `CLINICAL_REVIEW_STATUS` (`catalog-meta.js`) defaults to `'unreviewed'`; evidence strip, result-reader source line, and detail copy explicitly display «بازبینی بالینی: انجام نشده». Flip it to `'reviewed'` only after qualified sign-off. Disclaimer must remain visible in detail and footer.
- Reference ranges vary by lab/method; keep the “official lab report is authoritative” language.
- FIB-4: PLT raw >1000 up to 1,000,000 is converted /1000 **before** validation; age ≥65 uses cutoff 2.0 (not low vs further assessment, never labelled “high”). Framingham is D’Agostino 2008 lab general-CVD model; validate TC/HDL in entered units, convert mmol/L ×38.67, clamp output 0.1–99.9 with `<0.1`/`>99.9` labels. BMI and eGFR classify on the rounded displayed value. eGFR is CKD-EPI 2021 (not CKD-EPI 2009). Always show educational/clinical-discussion caveats.
- Ask-AI demo wording: use «معمولاً» for reference ranges/usual prep, «در محدودهٔ پیش‌دیابت (IFG) … تشخیص قطعی نیست» for FBS 118, and advise clinician discussion about repeat/HbA1c; fatty-liver answer must say these are tests a clinician usually requests, usual fasting/prep caveats, and no self-starting drugs/supplements. Static demo disclaimer must stay visible: «نمونهٔ آموزشی ثابت — هوش مصنوعی واقعی نیست و تشخیص پزشکی نیست.»
- Font licensing: `assets/fonts/SOURCE.md` records the GitHub source and that FontIran rights are required. Do not claim the font files are open-source.

## Senior advisor MCP

- The harness config was fixed on 2026-12-20: `G:\deepseek-harness-data\cordis.patch.yml` `mcp-senior.toolCallTimeoutMs` raised from `120000` to `600000` (server worst case ≈545s: 3 provider attempts × 180s + backoff). Backup: `cordis.patch.yml.bak-senior-timeout-20261220`.
- This client timeout change takes effect in a new harness session/restart. The server itself has `TIMEOUT_MS` default 180s and 2 automatic retries.
- If a senior call times out again: check the active patch (root vs profile), confirm the running MCP process, inspect server stderr logs, and only then retry once. Do not change the specialist model catalog or route specialists as agents.
- Use `provider="avalai"` on this profile, `task_type` per need, compact briefs. Log calls in `docs/SENIOR_REVIEW_LOG.md`.

## Verification checklist

Run before claiming completion:

1. `node --check UI/version2/js/app.js` and `charts.js`, `catalog-meta.js`, `tools.js`.
2. Grep raw hex in `UI/version2/css/styles.css` and `tools.css` → none.
3. Serve `UI/version2` on `127.0.0.1:8766`; use Playwright at 1440×900:
   - seven tabs: one panel each, active nav/title, no horizontal overflow, chart canvases non-zero on data tab;
   - search dialog: default list, query “تیروئید” + Enter → `#test/tsh`; test Arabic-letter normalization/aliases;
   - package dialog opens, included test navigates to detail; CTA filters tests to package;
   - detail: gauge + D3 strip + ECharts range chart, sticky TOC scroll/active state, aside bounded, reset-to-midpoint, SI toggle, high/low/empty input, public/pro switch;
   - console errors = 0.
4. All 18 tests smoke loop: default value normal, no NaN/undefined, SI toggle (`#simUnitToggle`) works where `siConvert` exists (12 tests) and round-trips.
5. New tools: open AI launcher on multiple pages; check typing dots/streamed text, all three samples (liver primary lab-report link → `#test/lft`; FBS range chart; hard multi-turn → support card), static disclaimer, reduced-motion instant text, Escape focus return, package action closes widget and opens package. Test FIB-4 (normal, age ≥65, 200000 platelets, invalid input), Framingham (male/female, mmol/L), BMI boundary rounding, eGFR sample 92/G1 and invalid age; switch public/pro and verify both result blocks; axe WCAG checks on `#calculators` and open AI widget. Keep `SUPPORT_PHONE` a clearly marked placeholder until the owner supplies the official number.
6. Screenshot final home/tabs/detail desktop and inspect visually. Mobile is fallback; do not claim mobile perfection.
7. Bilingual: test both flag buttons, persistence, hash retention, html lang/dir, header fit at 1440/1280; in English scan all 7 tabs, all 18 test sheets, calculators results, dialogs, AI demos and chart options for Persian text/attrs (must be 0); verify Persian mode retains Persian digits/English lab-report names and no console errors; axe both modes.
8. Lab cards: at 1440×900 load all 18 cards in fa/en × public/pro and verify equal card heights per mode (419/497/382/460px), no overflow, 0 axe violations, focus outline solid, card click opens detail, pro critical values remain in DOM/title. Check 1024/768 rows and card arrows in LTR.
9. Specialist filter: in fa/en select «بر اساس تخصص»/By specialty, check all domain chips and counts (9/4/3/5/3/1/1/0/0), filter Biochemistry (9 tests), click Genetics (0 tests, empty state), search «بیوشیمی»/Biochemistry (9 tests), switch back to organ/type, and verify the atlas page still renders organ/type. Check no Persian leakage in English mode and 0 axe violations.
10. Owner band: on fa/en home, verify `#owners` appears above the header only on landing, both logo images load at 80/76px (1440) without distortion, label «مالک و تولیدکننده»/OWNED AND PUBLISHED BY and alt switch language, EN caption appears only in English, no overflow, 0 axe violations, H1 still visible at 900px, inner tabs hide the band.
11. Elder mode: off root 16px and approved UI; toggle on → `medlab_elder=on`, root 19px, public audience, plate hidden, AI launcher hidden, tests grid 2 columns/equal heights, no overflow across 7 tabs fa/en, 0 axe on tests/calculators; reload keeps on; toggle off restores UI; check 1280/1024/820 header.

## Files to read first

- `DESIGN.md`
- `UI/version2/index.html`
- `UI/version2/css/tokens.css`
- `UI/version2/js/app.js` (`state`, `route`, `showTab`, `bindCombobox`, `renderDetail`, `updateSimulator`, `setupDetailInteractions`)
- `UI/version2/js/charts.js`
- `UI/version2/js/tools.js`, `UI/version2/css/tools.css`, `docs/CLINICAL_TOOLS.md`, `docs/AI_CHAT_REFERENCES.md`
- `UI/version2/js/i18n.js`, `en-ui.js`, `en-data-tests.js`, `en-data-packages.js`, `docs/BILINGUAL.md`, `assets/icons/flags/`
