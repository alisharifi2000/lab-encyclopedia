# Design System — آزمایش‌نامه / MedLab Atlas

Version 2.0 · desktop-first editorial clinical encyclopedia · Persian RTL

## 1. Concept

**Journal of the Bench.** The interface borrows the authority of an academic monograph and the precision of a clinical laboratory: warm paper, ink-blue structure, hairline rules, numbered sections, tabular reference ranges, and one deep-blue “specimen plate” as the signature visual. It is not a SaaS dashboard. There are no decorative gradients, no emoji icons, and no stock medical photography.

Reference cues:

- **Mayo Clinic Laboratories** → academic restraint, catalog-first search, clear specimen/technical information, quiet trust.
- **Aramesh Lab** → patient-friendly access, package-led starting points, bright approachability, clear prep guidance.

Neither brand’s logo, trade dress, copy, or assets are copied. The structure and visual language are original.

## 2. Brand and logo

**Name:** آزمایش‌نامه · **Latin lockup:** MEDLAB ATLAS

**Mark:** a rounded ink-blue tile containing a paper ring cap, a test-tube outline, teal liquid, and a single magenta reference-range tick/dot. The mark combines the specimen tube and the range marker that appear throughout the UI.

| File | Use |
|---|---|
| `assets/logo-mark.svg` | Header mark on light paper |
| `assets/logo-mark-inverse.svg` | Footer mark on dark ink |
| `assets/favicon.svg` | Browser tab icon |
| `assets/logo.svg` | Full lockup for documentation / external use |

Usage: keep clear space equal to the cap ring diameter; use the inverse mark on dark surfaces; do not mirror, recolor the liquid, add a gradient, or place the magenta tick on a magenta background. Header wordmark uses IRANSans 900; the Latin sub-lockup uses IBM Plex Mono.

Voice: precise, calm, plain-spoken in public mode; compact and technical in specialist mode. Never alarmist. Never claim a diagnosis.

## 3. Audiences and design principles

Two audiences share one data model:

1. **عموم / patients and carers** — plain-language summary, “when to take it seriously”, one small lifestyle step, result reader with plain verdict and next-step disclaimer, specimen/prep guidance.
2. **متخصص / clinicians and laboratory experts** — LOINC/CPT, critical low/high, interferences, reflex algorithm, SI/conventional unit toggle, pre-analytical rejection notes, methods and stability.

The switch lives in the header on every screen and persists in `localStorage` (`medlab_aud`). It re-renders copy in place without reload. Public is the default.

Principles:

- **One idea per tab.** Seven focused tabs replace the old single long page; the floating Ask-AI demo is a cross-page support layer, not a tab.
- **Three ways in, always visible in the header:** packages, tests/search, body/type atlas.
- **Show the number in its reference context** before explaining it.
- **Label status in text**, not color alone; color is a second cue.
- **No invented medical data.** Ranges, critical values, and disclaimers come from the local dataset. No synthetic population bell curve is drawn.
- **Quiet motion.** Hero entrance, D3 marker transitions, hover feedback, native dialog entrance. Everything respects `prefers-reduced-motion`.

## 4. Information architecture

Hash-routed static SPA:

| Tab | Hash | Content | Primary action |
|---|---|---|---|
| خانه | `#home` | Hero + search + interactive specimen plate + three access paths | Search or pick a path |
| پکیج‌های چکاپ | `#packages` | Category chips + 5 package rows initially + load more + native detail dialog | Open package → inspect tests |
| آزمایش‌ها | `#tests` | Search, quick filters, type/organ toggle, category chips, A–Z index, cards, load more | Open test sheet |
| نقشهٔ بدن | `#atlas` | D3 body silhouette (8 organ hotspots) or D3 radial type donut, plus text list | Select group → filtered tests tab |
| آماده‌سازی | `#prep` | 4-step timeline + 5 category chips + 8 `<details>` guides | Read public or pro guidance |
| داده‌ها | `#data` | ECharts coverage bars, TAT scatter, prep heatmap + summaries + data tables | Click chart → filtered tests / test sheet |
| خطرسنجی | `#calculators` | FIB-4, Framingham 10-year CVD risk, BMI and eGFR (CKD-EPI 2021) calculators | Enter values → plain or technical interpretation |
| برگهٔ آزمایش | `#test/<id>` | Hero, evidence strip, sticky TOC, result reader, interpretation, prep, reference ranges, uses/refs, sticky aside | Read result / switch audience |

Native dialogs: global search, package details, mobile menu. No manual focus trap; native `showModal()`, `closedby="any"`, and an `Escape` fallback. `overscroll-behavior: contain` on modal and backdrop.

Floating Ask-AI: a non-modal `<dialog popover="manual" role="dialog" aria-modal="false">` plus a fixed pill launcher on every page. It does not dim or block the page (`::backdrop` transparent); Escape, outside click, hash navigation and action clicks close it and return focus to the launcher.

Three access paths are explicit on the home tab and in the header:

1. **Package** — curated condition/checkup bundles.
2. **Search** — hero search, header search dialog, `Ctrl/Cmd+K`, `/`, and library search.
3. **Category / organ** — body atlas, radial type index, library type/organ chips, and data-chart click-through.

## 5. Design tokens

Source of truth: `css/tokens.css`. Components use `var(--…)`; no raw hex/rgb colors in `styles.css` (checked with grep; only SVG tube shading uses local `<linearGradient>` stops inside the illustration).

### Color

| Semantic | Token | Value |
|---|---|---|
| Paper background | `--c-paper` | `#FBFAF7` |
| Surface | `--c-white` | `#FFFFFF` |
| Primary ink | `--c-ink-900` | `#14202B` |
| Secondary ink | `--c-ink-700` | `#44525F` |
| Structure / primary | `--c-blue-900` | `#0B3A5B` |
| Clinical teal | `--c-teal-700` | `#0B6E6D` |
| Teal solid | `--c-teal-600` | `#0E7C7B` |
| Highlight / cardiology | `--c-magenta-700` | `#B0245F` |
| Borderline / vitamins | `--c-amber-700` | `#8A5A00` |
| Critical / high | `--c-red-700` | `#B3261E` |
| Low | `--c-low-700` | `#315F8C` |
| Hairline | `--c-rule` | `#D9D5CB` |

Contrast checked on paper: ink 15.8:1, ink-700 7.7:1, blue 11.4:1, teal 4.8:1, magenta 6.2:1, amber 5.7:1, critical 6.3:1. Text on tinted teal uses `--c-teal-700` (5.3:1 on tint).

**Audience accents:** public mode uses the clinical teal (`--aud-accent: var(--c-teal-700)`); specialist mode switches interactive accents, the audience flag, and the hero plate to laboratory cobalt (`--c-cobalt-800: #1B4F72`, `--c-cobalt-700: #23648F`, tint `--c-cobalt-100: #E5EFF6`, plate `#163E5C`). Active controls use `--aud-accent`, body color stays ink, semantic status colors stay unchanged. A small `#audienceFlag` pill in the hero kicker reads «نمای عمومی · زبان ساده» vs «نمای تخصصی · داده‌های بالینی»; the header audience switch mirrors the active color.

Category palette (curated, no violet): hematology `#B3261E`, biochemistry `#0B3A5B`, cardiology `#B0245F`, endocrinology `#0B6E6D`, vitamins `#8A5A00`, immunology `#315F8C`, urinalysis `#0E7C7B`, coagulation `#44525F`.

Status colors are semantic tokens: `--status-normal*`, `--status-borderline*`, `--status-high*`, `--status-low*`. Status always has an icon or label.

### Typography

- **Persian UI & display:** self-hosted `IRANSansWeb` FaNum builds in `assets/fonts/` (weights 300, 400, 500, 600/700, 800, 900). Source: [akiarostami/iransans](https://github.com/akiarostami/iransans); licensing note in `assets/fonts/SOURCE.md`.
- **Latin scientific labels / codes:** `IBM Plex Mono` from Google Fonts (only Latin labels, abbreviations, codes, references).
- **Display:** `--fs-display: clamp(2.2rem, 1.45rem + 2.6vw, 3.75rem)`, H1 weight 800, line-height 1.3.
- **Section H2:** `--fs-h2: clamp(1.7rem, 1.35rem + 1.3vw, 2.45rem)`, weight 700.
- **Body:** 1rem, line-height 1.88; lead 1.17rem. Persian text never uses letter-spacing; mono labels use `.08em` tracking.
- **Numbers:** Persian digits in all Persian copy, values, counts, ranges, axes, tooltips, and placeholders. Persian decimal separator `٫`. English titles, Latin abbreviations (`HbA1c`, `Vit B12`), and references keep their standard Latin notation. `persianizeNumbers()` handles rendered DOM; chart formatters localize canvas text explicitly.

### Spacing, shape, motion

- 4/8/12/16/24/32/48/64/96 spacing scale (`--s-*`).
- Radii: 4px data/chips, 8px controls, 12px cards/panels, 20px large surfaces, pill for chips.
- Hairline 1px rules are the primary separator; shadows are rare and reserved for hover/dropdown/dialog.
- Motion: 150ms micro-interactions, 240ms dialogs, 420ms D3 marker transitions, 550ms ECharts entrance; `prefers-reduced-motion` collapses all durations and skips chart animations.

## 6. Layout

- Desktop-first at **1440×900**; content container max 1280px with `clamp(1.25rem, 3.8vw, 3.5rem)` inline padding. Header 72px, sticky.
- Home hero: 2-column split, copy on the right (RTL first), specimen plate on the left; fits the first viewport at 1440×900.
- Section pattern: hairline top rule, teal section index with leading rule, large H2, right-hand lead paragraph.
- Tests: 3-column editorial cards; 2 columns ≤1040px; 1 column ≤700px. Six cards initially; load more adds six and focuses the first new card.
- Packages: ruled 4-column rows (index, icon, content, facts/CTA); five rows initially; load more adds five.
- Prep: 4-column timeline; 2-column `<details>` guide grid.
- Data: coverage + TAT side by side, prep heatmap full width; every chart has a text summary and native `<details>` table.
- Detail: 2-column layout with main sheet and sticky aside (scrollable when taller than viewport), plus a sticky in-page TOC under the header.
- Breakpoints: 1180, 1040 (primary nav → menu), 920 (hero/atlas/detail stack), 820, 700, 430. Mobile is a maintained fallback, not the current polish priority.
- RTL: logical properties (`inset-inline-*`, `margin-inline-*`, `padding-inline-*`, `border-inline-start`). Latin/numeric strings isolated with `dir="ltr"`, `lang="en"`, or `<bdi>`.

## 7. Components

**Header:** brand lockup, seven-tab nav (`aria-current="page"` + 2px magenta underline), search pill (`Ctrl K`), compact **flag language switch** (Iran for فارسی, Great Britain for English), audience switch, mobile menu button. Nav order: خانه · پکیج‌های چکاپ · آزمایش‌ها · نقشهٔ بدن · آماده‌سازی · داده‌ها · خطرسنجی.

**Hero specimen plate:** deep ink-blue panel with specimen number watermark, sample tabs (HbA1c, FBS, TSH, Vit D), large Persian-digit value, verdict dot + text, D3 reference axis with marker, range caption, note, and library link. Tab change updates axis and text with D3 transition; `aria-live` readout.

**Paths:** three ruled columns, each with number badge, kicker + dataset count, title, description, arrow. Counts are filled from the dataset.

**Owner/publisher band:** the two owner-organization marks appear at the very top of the **landing page only**, in normal flow above the header (not sticky, not inside the header): `.landing-owners` with the eyebrow «مالک و تولیدکننده» / OWNED AND PUBLISHED BY and a flat co-brand lockup — TUMS first (parent institution), EMRI second — separated by a logical 1px vertical hairline. No cards, shadows, recoloring or cropping; larger marks at 80px (TUMS) and 76px (EMRI) high, `width:auto`; responsive 64/60px ≤1100, 52/48px ≤720, 44px ≤380. The English page shows a small `EMRI · TUMS` mono caption because the EMRI image is Persian-only; all names are in language-switched `alt`. Visibility is `body[data-tab='home'] .landing-owners { display:block }`, so inner pages/tests/detail retain the ordinary header top edge.

**Elder-friendly mode (`html[data-elder='on']`):** an opt-in accessibility mode, off by default, toggled from `.elder-toggle` in the header or mobile menu and persisted as `medlab_elder`. Root font size becomes 19px, the audience is set to public, and non-essential layer content is hidden: specimen plate, hero kicker, popular-search chips, AI launcher, decorative mono/section labels, brand Latin sublabel, footer spectrum, audience switch, quick filters, A–Z bar and library browse filters. Test cards become 2 columns with no English secondary names/tags and 19px summary text; calculator layout is single-column. Existing search, tabs, cards, language switch, owner band and links remain. Off state restores the approved UI unchanged. Details/QA: `docs/ELDER_FRIENDLY.md`.

**Atlas:** the organ view uses a real anatomical illustration (`assets/anatomy-body.svg`, a composite adapted from the MIT-licensed Body Atlas: male silhouette + 10 internal organs) behind a D3 overlay (`role="group"`) of eight numbered hotspots with leader lines and target dots; hotspots are links, and the text list is the keyboard-friendly alternative. The type view is a D3 radial donut (arcs + counts). Hover/focus previews the group; click navigates to the filtered tests tab. The disclaimer states the figure is schematic and credits Body Atlas. Attribution/license: `assets/ANATOMY_SOURCE.md`, `assets/anatomy-LICENSE.txt`, `assets/anatomy-THIRD_PARTY_NOTICES.md`.

**Test cards:** white ruled card with the 3px category top rule. A single top row holds only the abbreviation pill and category icon/name (nowrap, category ellipsis). Below it a fixed-height title slot holds the Persian title (or English primary title in English mode) and the bold English lab-report name (`.test-en`, IRANSans 600, ink-blue, 2-line clamp, LTR; hidden in English mode to avoid duplication). The summary is clamped to three lines. One inset `.test-range` block contains the primary parameter + reference value, the D3 mini range glyph, and — in specialist mode only — a one-line critical-value note separated by a hairline and magenta dot (full critical text stays in the DOM and in `title`; the detail sheet shows the full value). Modern-method badges sit in the top row in public mode and in the `.tc-tags` line beside quiet mono LOINC in specialist mode. The footer has plain fasting/tube/turnaround meta tags and a text CTA, with the arrow flipped for LTR. Reserved title/English/summary/footer slots make all 18 cards equal height per mode at 1440 (fa public 419px, fa pro 497px, en public 382px, en pro 460px). Hover lifts 2px with a soft shadow; card focus ring is inset and visible.

**Library specialist taxonomy:** the tests page browse-mode control has three options — type, organ, specialty. `SPECIALTY_CATEGORIES` / `SPECIALTY_TEST_IDS` in `catalog-meta.js` are derived presentation metadata (multi-membership allowed): Clinical Biochemistry (9), Hematology (4), Immunology & Serology (3), Endocrinology (5), Cardiac Markers (3), Urinalysis & Body Fluids (1), Coagulation (1), Genetics (0) and Microbiology (0). Domain names are bilingual and are included in the library search haystack. Zero-count domains remain visible and show the normal empty state; they never invent tests. The atlas page stays organ/type only; `setLibraryBrowseMode()` handles the third library mode without changing `state.atlasMode` to specialty.

**Modern-method badge:** amber star pill «روش جدید آزمایش» only on hs-Troponin I and hs-CRP cards and detail hero. `MODERN_METHODS` in `catalog-meta.js` holds tooltips; a portal tooltip (`#floatingTip`, `[data-tooltip]`) opens on hover/focus so card overflow never clips it. The hs-Troponin I detail sheet also shows a visible chest-pain emergency note. HbA1c is not badged because “new method” is not defensible for a long-standing standard assay.

**Packages:** filter chips with counts, editorial rows, native detail dialog with title, icon, summary, included test buttons (open test sheet), extra markers, prep tiles, public needs/symptoms or pro algorithm, CTA to filter library.

**Preparation:** 4-step timeline with category color tokens, filter chips, native `<details>` cards; public shows allowed/forbidden/why; pro shows mechanism/bias/rejection/reference; related test chips open the test sheet. `aria-live` not required here.

**Data dashboard:** ECharts coverage bars, TAT scatter (two series: fasting / no fasting), pre-analytical heatmap (4 columns with colored dots); summaries computed from data; data tables for every chart.

**Clinical calculators:** one editorial page with a `.calc-intro` band (kicker «از عدد تا تصمیم» / FROM NUMBER TO DECISION, heading, lead and three numbered steps on an `<ol>`), then a `.calc-shell`. A four-card tablist (FIB-4, Framingham, BMI, eGFR; each with Lucide icon, label/sublabel, clinical question and index) uses arrow/Home/End keys. Before the inputs is a two-column `.calc-about` block: left "این شاخص چیست؟ / WHAT IS THIS SCORE?" with question, expanded audience-aware explanation (`aud-public-only` / `aud-pro-only`), "چه کمکی میکند؟ / How it helps" and "مهم است بدانید / Important to know"; right "طیف تفسیر / INTERPRETATION SCALE" with a preview band scale and numeric legend. Each form has labelled numeric inputs with inline units, select/checkbox flags, live validation, calculate/clear. Results show a large Persian-digit value, band chip, the same scale with a clamped marker/value label, active legend row (`is-active`, `aria-current`, visible «نتیجهٔ شما / Your result» tag), an explicit "not a diagnosis" note, then:
- **Public (`aud-public-only`):** three `.calc-insight-card` blocks (At a glance, What it does not mean, Typical next step), a Framingham `.calc-people` 10×10 pictograph (100 dots, filled vs outlined, exact risk in `role="img"` aria-label, population-estimate caption), and a `.calc-related` section with up to four existing-dataset test chips + optional related-package button + hedged educational disclaimer. Mapping: FIB-4 LFT/CBC (+Lipid/HbA1c for mid/high) + fatty-liver package; Framingham Lipid/FBS (+HbA1c/Creat for mid/high); BMI under CBC/TSH/VitD + routine-checkup, normal/over FBS/Lipid, obese FBS/HbA1c/Lipid/LFT + fatty-liver; eGFR G1/G2 Creat/UA + kidney-bp + albumin note, G3–G5 Creat/UA/FBS/Lipid + kidney-bp, G4/G5 earlier-discussion note. No troponin or CRP suggestions.
- **Specialist (`aud-pro-only`):** four `.calc-pro-section` cards in fixed order: Model & calculation (formula + substituted values; Framingham coefficient list β/mean/S0), Thresholds/interpretation, Validity/limitations, Reference. Formulas/coefficients are `lang=en dir=ltr`; FIB-4 age ≥65 uses the 2.0 cutoff; eGFR uses rounded value consistently.
Scales: FIB-4 0–5 (<1.3 / 1.3–2.67 / >2.67; age ≥65 uses 2.0 bands), Framingham 0–40% (<10 / 10–<20 / ≥20), BMI 10–50 (WHO), eGFR 0–120 (G1–G5); tick labels use Persian digits and terminal "5+/40+/50+/120+" labels. Scale SVG has `role="img"` aria-label generated from the same band data; legend is a visible list. Details/sources: `docs/CLINICAL_TOOLS.md`.

**Ask-AI demo widget:** fixed launcher bottom-left in RTL; popover with header, pinned static-demo banner, three sample chips, scrollable transcript, typing dots, streamed text reveal, action chips and replay. Answers are built from dataset objects (`TEST_PACKAGES['fatty-liver']`, FBS range/interpretation) and clearly labeled static educational demo. Scenarios: (1) fatty-liver package with a primary `.ai-action--primary` lab-report button «برگهٔ آزمایش کبد (LFT)» linking to `#test/lft`; (2) FBS 118 with an inline `.ai-range-viz` SVG range chart (bands: below range, normal 70–99, borderline/IFG 100–125, above ≥126; marker 118, ticks and numeric legend; role="img" generated aria-label); (3) `hard` multi-turn conversation: creatinine 1.9 + high BP + leg swelling → user asks about kidney failure → assistant calls it a complex issue and shows `.ai-support-card` with a support/experts number placeholder, demo-number note, emergency note (115) and creatinine lab-report link. Auto-scroll follows only while near the bottom; reduced-motion shows all turns and extras at once. Reference patterns: `docs/AI_CHAT_REFERENCES.md`.

**Test detail:** hero with abbr, category, Persian H1, **bold English lab-report name** (`.detail-en`: IRANSans 700, ink-blue, 0.95–1.12rem, LTR), audience summary, info chips, evidence strip with four cells (references count, **clinical review status**, educational scope, content version). The programmatically focused H1 intentionally has no interaction ring; interactive controls keep `:focus-visible`. Sticky TOC (`01 نتیجه`, `02 تفسیر`, `03 آماده‌سازی`, `04 بازه‌های مرجع`, `05 منابع`) with IntersectionObserver active state. Result reader with group select, Persian-digit text input, optional SI toggle, range slider + reset-to-midpoint, ECharts banded gauge with centered value/unit/parameter/status chip, D3 range strip with marker, explanation card, legend, disclaimer, review/source line, subparameters. Interpretation uses two spotlight cards + high/low lists + pearl. Prep cards + special strip + pro rejection. Reference-range ECharts chart with labels outside bars and a nice axis max. Uses/refs/disclaimer. Aside: specimen tube + spec list, pro-only technical card, related tests.

**Result slider orientation:** `#simSlider` is explicitly `dir="ltr"` and CSS `direction: ltr`, matching the left-to-right D3 range strip (`scaleLinear().range([pad, width-pad])`). Moving the thumb right therefore increases the numeric value and moves the marker right; keyboard ArrowRight also increases. Do not remove this override in RTL, or the thumb and marker move in opposite directions.

**Dialogs:** native `<dialog>` with `closedby="any"`, `showModal()`, `overscroll-behavior: contain`, backdrop blur. Search dialog has combobox input + listbox options + quick-start chips. Package dialog is rendered into its body before opening. Fallback pointer listener for browsers without `closedBy`.

**Footer:** dark ink band, inverse mark + wordmark, link columns, methodology note, bottom copyright + English educational-use line, and a 3px eight-segment category spectrum above the grid.

## 8. Data visualization rules

- **D3 7.9** owns custom SVG: hero reference axis, card mini range glyphs, detail range strip, body map, radial type donut.
- **Apache ECharts 5.5.1** owns canvas charts: detail gauge, reference-range comparison, coverage bars, TAT scatter, pre-analytical heatmap.
- **No fake bell curve / no synthetic population.** The old `chart.type: 'curve'` values are not used for a population claim; the detail chart compares dataset reference ranges only.
- Every chart has an accessible name, a text summary, and (on the data tab) a semantic data table with `<caption>`, `scope="col"`, `scope="row"`.
- Chart text is localized with Persian digits. Click affordances: data chart bars/points/cells open tests or filter the library; cursor pointer.
- ECharts instances are registered by key, resized on tab show/window resize/font load, and disposed when detail re-renders. Hidden tabs are shown before resize.
- Reduced motion: ECharts `animation:false`; D3 skips transitions; CSS durations collapse to `.01ms`.

## 9. Accessibility

- `lang="fa" dir="rtl"`, skip link, one `<main>`, one H1 per view, landmarks (`header`, `nav`, `main`, `aside`, `footer`), heading hierarchy.
- Focus-visible ring: 3px magenta on light surfaces; teal outline on search fields; SVG hotspots get a magenta stroke. Native dialogs restore focus on close.
- Search combobox follows `role=combobox` / `listbox` / `option`, `aria-expanded`, `aria-controls`, `aria-activedescendant`; arrow/Home/End/Enter/Escape; IME composition guard; pointer fallback.
- All controls are native buttons, links, inputs, selects, `<details>`, or `<dialog>`. No `div` buttons. No manual focus traps.
- Touch targets are 44px under coarse pointers; desktop controls 36–56px.
- `[hidden] { display:none !important; }` so flex/grid never overrides hidden tab panels.
- Charts have text alternatives; status is never color-only; `forced-colors` rules for active options and SVG focus.
- Ask-AI popover is non-modal (`aria-modal="false"`), has an accessible name, pinned demo disclaimer and live status region; typing animation is bypassed under reduced motion. Calculator tablist uses roving tabindex and Arrow/Home/End keys; errors use `role="alert"` and invalid inputs get `aria-invalid="true"`; results are announced via `aria-live="polite"`. Badges are keyboard-focusable with a portal tooltip.
- No fabricated “reviewed by” credentials. The evidence strip only states dataset-backed counts and scope.
- **Clinical review switch:** `CLINICAL_REVIEW_STATUS` in `js/catalog-meta.js` defaults to `'unreviewed'`; the detail sheet, evidence strip, and result reader explicitly show «بازبینی بالینی: انجام نشده» and the dataset source. Flip the switch only after qualified clinical/lab sign-off. No reviewer names or dates are invented.
- **Icons:** all interface icons come from the Lucide icon set (ISC License), vendored as an inline 24px symbol sprite in `index.html` and `assets/icons/lucide-sprite.svg`. No emoji are used. License: `LICENSES/lucide-ISC.txt`; attribution: “Icons: Lucide (ISC)”.
- **Organ/lab glyphs:** selected Health Icons filled 24px assets (CC0 1.0) are vendored in a second inline sprite (`#hi-*`, class `.organ-icon`) and used only in existing icon slots: test-card and detail-hero category marks (with the original dot as fallback) and three prep wells (pills, bladder, test tubes). Source mapping: `assets/ICON_SOURCES.md`; license: `LICENSES/healthicons-CC0.txt`; research: `docs/ASSET_SOURCES.md`.

## 10. Content and medical safety

- 18 tests, 10 packages, 8 preparation conditions, 8 categories/organs, from the original data files retained in `js/` (the former v1 baseline was removed on client request).
- No backend, no login, no price data, no user data collection. Audience preference is the only localStorage key (`medlab_aud`).
- Educational disclaimer is present in the detail sheet and footer; result reader repeats “not a diagnosis”. Reference ranges vary by lab/method and the official lab report is authoritative.
- References are shown as supplied by the dataset. No reviewer names or clinical approval claims are invented.
- Risk calculators are educational screening/decision aids, not diagnosis: FIB-4 (Sterling 2006; McPherson 2017), Framingham (D’Agostino 2008), WHO BMI and CKD-EPI 2021 eGFR (Inker 2021). Framingham is not validated in the Iranian population; eGFR is not valid in AKI/pregnancy/extremes; every result says to discuss with a clinician.
- The Ask-AI widget is a **static demo**, not a real LLM, backend or diagnostic service. Its answers only restate local dataset facts with usual-practice caveats and refer users to clinicians. No network, storage or user input is sent.

## 11. File map

```
Repository root (GitHub Pages site):
  index.html
  robots.txt, _headers, .nojekyll
  assets/logo*.svg, favicon.svg
  assets/anatomy-body.svg + ANATOMY_SOURCE.md + anatomy-LICENSE.txt + anatomy-THIRD_PARTY_NOTICES.md
  assets/icons/lucide-sprite.svg
  assets/icons/flags/ir.svg, gb.svg + circle-flags-LICENSE.txt
  assets/logos/tums.png, emri.png + SOURCE.md (client-supplied organization marks)
  assets/fonts/IRANSansWeb_*_FaNum.woff2 + SOURCE.md
  css/fonts.css, tokens.css, styles.css, tools.css
  js/data.js, clinical-meta.js, packages-conditions.js (copied dataset)
  js/catalog-meta.js (organ mapping, aliases, palette, plate samples, icons)
  js/en-ui.js, en-data-tests.js, en-data-packages.js (English translation overlays)
  js/i18n.js (language state, dataset overlay, static/dynamic DOM translation, number helpers)
  js/charts.js (D3 + ECharts renderers)
  js/app.js (state, routing, rendering, search, simulator, dialogs, modern badge markup, troponin safety note)
  js/tools.js (Ask-AI static animated widget, calculators, portal tooltip)
  docs/CLINICAL_TOOLS.md, docs/AI_CHAT_REFERENCES.md, docs/BILINGUAL.md
```

The repository root is the only active site (served by GitHub Pages from `main` / root); the former v1 baseline and its archive were removed on client request.

## 12. Verification and senior review

Senior advisor used 26 tool calls (25 successful responses; one initial timeout, then fixed; one usage footer was not captured). Full ledger: `docs/SENIOR_REVIEW_LOG.md`. Formal scoring: 8.2/10 at first desktop critique, then 9.1/10 at the final review with three suggested blockers; the review-status blocker was then implemented. Call 9's “Clinical Atlas Index” redesign blueprint was **not applied** after the client froze the current UI. Call 10 validated Health Icons organ glyphs in existing slots. Calls 11–13 designed and clinically reviewed the new features: floating Ask-AI static demo, «خطرسنجی» tab (FIB-4, Framingham, BMI, eGFR), modern-method badges and troponin safety note. Call 14 validated HOMA-IR/eAG formulas but that addition was paused when the client redirected to bilingual work. Call 15 specified the hybrid bilingual architecture. Calls 16–17 redesigned only the lab-test cards on #tests. Call 18 placed the owner-organization band at the landing bottom; call 19 moved larger owner logos to a top band above the header (landing only) and recommended the ownership wording «مالک و تولیدکننده» / OWNED AND PUBLISHED BY. Call 20 gave the calculator-page redesign blueprint (intro/explainer → 4-card selector → about + scale preview → inputs → result scale + interpretation); call 21 reviewed it at 8/10 and recommended the added scale note, tick labels, mobile scale-first order, stronger tick typography and avoiding repeated questions. Calls 22–23 produced next-feature suggestions only (no UI changes implemented). Calls 24–26 reviewed clinical safety of result-based lab topics, visual hierarchy of the result dashboard, and the implemented upgrade (8.5/10; edge-case/mobile/a11y checks completed).

Verified at 1440×900 with Playwright:

- Seven tabs show one panel each (home shows hero + paths), no horizontal overflow (`scrollWidth === clientWidth === 1440`), nav active state and titles update; 1280px header fits without overflow.
- Search dialog: default suggestions, query “تیروئید” → Enter opens `#test/tsh`; Persian normalization and aliases.
- Package dialog opens from row CTA; included tests navigate to test sheet; Persian meta/copy.
- All 18 test sheets render default value in normal range, gauge + D3 strip + ECharts reference chart; 12 SI-capable tests convert value/unit and round-trip without NaN.
- Simulator high/low input and range-group changes update verdict and explanation; gauge status chip; reset button.
- Zero console errors on home, tabs, search, package, and detail flows.
- JS syntax checks pass (`node --check` on app.js/charts.js/catalog-meta.js/tools.js); no raw hex in styles.css or tools.css.
- New tools verified: AI widget opens non-modally, types question → dots → streamed answer, all three samples built from data, fatty-liver primary lab-report action opens `#test/lft` and closes the widget, FBS chart renders 4 bands/marker/legend/aria-label, hard multi-turn scenario shows 2 user + 2 assistant messages and the support card after ~6s (or instantly with reduced motion), focus returns on Escape; calculators tested for FIB-4 (normal/age ≥65/µL conversion/invalid), Framingham (male/female sample 7.2%/4.0%, mmol unit), BMI boundary rounding and eGFR sample 92/G1; axe WCAG 2A/AA/21A/AA zero violations on calculators and open AI widget (English hard scenario).
- Bilingual verification: English 7 tabs + all 18 test sheets show 0 Persian visible text/attributes, 18/18 smoke pass, no overflow; ECharts options contain no Persian; English calculators (FIB-4/Framingham/BMI/eGFR), search/package dialogs and both AI demos show 0 Persian leakage; flag switch persists `medlab_lang`, preserves hash and flips `lang/dir`; Persian regression retains Persian digits, title, English lab-report names and all tabs. Axe zero on English home/tests/calculators/CBC detail. Details: `docs/BILINGUAL.md`.
- Lab-test cards after the redesign: at 1440×900 all 18 cards have equal height in each mode/language (fa public 419, fa pro 497, en public 382, en pro 460); at 1024/768 rows also remain equal with no horizontal overflow; 0 axe violations in fa/en × public/pro; card link opens `#test/cbc`; focus outline solid; 0 console errors. Screenshots: `docs/screenshots/tests-cards-fa-public.png`, `tests-cards-fa-pro.png`, `tests-cards-en-public.png`, `tests-cards-en-pro.png`, `tests-cards-fa-public-all.png`.

## 13. Known limits / next steps

- Static prototype, no server-side persistence, accounts, ordering, or real lab integration.
- Ask-AI is intentionally a static demo; connecting a real LLM would require a backend, privacy review, rate limits and clinical-safety evaluation. The calculators are educational estimates; Framingham is not Iran-validated and eGFR has population/clinical limitations.
- Dataset content inherited from the original baseline; clinical ranges and critical values should be reviewed by qualified laboratory/clinical staff before production.
- IranSansWeb files are self-hosted from the GitHub repository above; the repository notes FontIran rights are required. Confirm redistribution rights before public launch.
- Desktop-first polish; mobile layout exists and was smoke-tested but is not the current quality bar.
- Bilingual layer is complete for the current dataset; new tests/packages must add entries to `en-data-tests.js` / `en-data-packages.js` and UI strings to `en-ui.js` (or use source-level `L(fa, en)` for dynamic strings). Run the English leakage scan after adding content.
- Search results are a flat ranked list with per-option group labels rather than grouped sections; highlighting matched substrings is a future enhancement.
- Package/prep/test filter state is not encoded in the hash beyond the active tab/test id; reload returns to the default filters.
- Dark theme is intentionally out of scope.
