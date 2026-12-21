# Senior Advisor Review Log

Project: آزمایش‌نامه / MedLab Atlas · Session date: 2026-12-20

## Timeout diagnosis and fix

- **Call 1** (`ui_ux_design`, AvalAI): harness returned `REQUEST_TIMEOUT: Request timed out`.
- **Cause:** active harness config `G:\deepseek-harness-data\cordis.patch.yml` set `mcp-senior.toolCallTimeoutMs: 120000`, while `G:\deepseek-harness-data\mcp-senior\server.js` uses `TIMEOUT_MS=180000` with 2 automatic timeout retries (worst case ≈545s). The client cut the call off before the server could finish/retry.
- **Fix:** backed up config to `cordis.patch.yml.bak-senior-timeout-20261220`; raised `toolCallTimeoutMs` to `600000` with an explanatory comment. Requires a new harness session/restart to load the client timeout.
- **Call 2 (manual retry)** succeeded. All later calls succeeded.

## Call ledger

| # | Task type | Outcome | Focus | Usage / cost | Applied |
|---|---|---|---|---|---|
| 1 | ui_ux_design | Timeout (client config) | Initial art direction / IA | no response | Diagnosed, fixed config |
| 2 | ui_ux_design | Success | Journal of the Bench direction, tokens, tabbed IA, dual audience, D3/ECharts split, logo concept | 1280 prompt + 3682 completion · $0.03838 | Core v2 system: palette, type, logo, tabs, search, native dialogs, D3 body/type map, D3 range strips, ECharts gauge/coverage/TAT/heatmap, pro card, no synthetic bell curves |
| 3 | ui_ux_design | Success | Desktop polish critique, current 8.2/10 → target 9.5 | 1422 prompt + 2834 completion · $0.03145 | Persian dialog meta, gauge value capped 34.4px + center status chip, outside-bar range labels, evidence strip, no fabricated review date, load-more count/focus, softer shadow, package meta localization |
| 4 | ui_ux_design | Success | Detail page + simulator audit | 1280 prompt + 2920 completion · $0.03202 | Sticky in-page TOC + IntersectionObserver, gauge chip as sole status badge, explanation card dedupe, reset-to-midpoint, bounded keyboard-scrollable sticky aside, D3 marker `.interrupt()`, nicer range axis max, larger chart labels, bdi isolation for mixed specimen text |
| 5 | ui_ux_design | Success | Tabbed IA / three access paths audit | 1416 prompt + 3416 completion · $0.03726 | Header nav priority reorder (packages before tests), path counts from dataset, active context prefix in results count, footer spectrum strip, IME/composing shortcut guard |
| 6 | ui_ux_design | Success | Visual identity critique | 1373 prompt + 3818 completion · $0.03992 | Refined H1 scale/weight (3.75rem max, weight 800) and H2 scale, body font remains IranSans, footer strip, kept logo/palette |
| 7 | complex_frontend | Success (2 provider attempts) | Accessibility & interaction audit | 5273 prompt + 6019 completion · $0.07572 | Atlas SVG role=group + title, rAF after dialog test navigation, aside tabindex, simulator composition guard + aria-invalid + Persian aria-valuetext, combobox IME guard/reopen, tab titles, safe decodeURIComponent, dialog close on route, active option non-color cue, forced-colors rules |
| 8 | ui_ux_design | Success | Final rubric / blockers | 1576 prompt + 1602 completion · $0.01944 | Scored 9.1/10. Blockers: explicit unreviewed status, search grouping/highlighting, hash-encoded filters. The review-status blocker was implemented afterwards (`CLINICAL_REVIEW_STATUS`). Other items deferred after UI freeze. |
| 9 | ui_ux_design | Success (2 provider attempts) | Bold redesign blueprint after harsh client feedback | 4049 prompt + 6253 completion · $0.07606 | Produced “Clinical Atlas Index”: cool clinical palette, one-screen navy hub with three overlapping doorway cards, open-source Lucide icons, numbered pagination. **Not applied** — client then said the current page was perfect and not to change it. Lucide icon sprite and anatomy/licence work already landed before the freeze and were kept. |
| 10 | ui_ux_design | Success (2 provider attempts) | Validate low-risk lab/organ icon integration without changing approved layout | 3839 prompt + 5061 completion · $0.06245 | Approved data-driven Health Icons swap in existing category/prep slots; zero-layout-shift guidance; recommended filled 24px set, dot fallback, fill-based `.organ-icon` namespace, no stock photos. Implemented with Health Icons (CC0), kept Body Atlas image/hotspots unchanged. |
| 11 | complex_frontend | Success (2 provider attempts, incomplete continuation limit) | Blueprint for static Ask-AI + FIB-4/Framingham/BMI/eGFR + modern method badges | 3768 prompt + 7782 completion · $0.08947 | Recommended new tab `#calculators`, non-modal static AI demo, exact Framingham 2008 lab-model coefficients, FIB-4 age ≥65 threshold, CKD-EPI 2021, BMI bands, filled icon/label rules. Implemented calculators, AI widget, badges. |
| 12 | complex_frontend | Success (2 attempts, incomplete continuation limit) | Clinically verify implemented formulas and edge cases | 2063 prompt + 4096 completion · $0.04408 | Confirmed Framingham male/female samples 7.2%/4.0%, eGFR 91.7→92 G1, FIB-4/BMI formulas. Corrections applied: FIB-4 normalize-before-validate (already ordered), stricter Framingham mmol bounds, clamp labels `<0.1`/`>99.9`, BMI/eGFR classify on rounded displayed values, G1/G2 CKD caveat, Framingham validation-age note. |
| 13 | ui_ux_design | Success | Review Ask-AI demo and badge wording/UX for medical safety | 1473 prompt + 2097 completion · $0.02418 | Sound overall (8.5/10; 9/10 after corrections). Applied: removed HbA1c from «روش جدید» set, added troponin ED/urgent caveats + visible emergency note, CRP not-diagnostic-alone note, FBS demo now prediabetes range with explicit non-diagnosis/usual-range wording, liver demo usual-practice qualifiers/no self-starting drugs, pinned static disclaimer, near-bottom-only auto-scroll. |
| 14 | complex_frontend | Success | Validate additional HOMA-IR / eAG formulas | 1310 prompt + 3821 completion · $0.04109 | Formulas confirmed; advised HOMA-IR continuous value only, no universal cutoff, HOMA1 caveats, eAG NGSP% input and reliability caveats. **Not implemented** — client redirected to bilingual work before the extra calculators were added. |
| 15 | complex_frontend | Success (1 automatic timeout retry) | Bilingual Persian/English architecture without redesign | 1695 prompt + 3410 completion · $0.03649 | Hybrid plan: i18n.js early + dataset overlays keyed by id + source-level language branches for dynamic strings + static/dynamic UI dictionary; Latin digits; system Latin font in English due FaNum digit mapping; reload-based switch preserving hash; QA leakage matrix. Implemented. |
| 16 | ui_ux_design | Success | Redesign only #tests lab-test cards to be more attractive and coherent | 1543 prompt + 3186 completion · $0.03521 | Diagnosed crowded top row, uneven rows and competing boxes. Blueprint: abbr+category-only header; reserved title/EN/summary slots; one inset range block with pro critical line inside; quiet LOINC/meta; single CTA; equal-height CSS. Implemented with full-card link, bilingual/RTL/LTR support. |
| 17 | ui_ux_design | Success | Review implemented card redesign and robustness | 1244 prompt + 2276 completion · $0.02551 | Score 8.5/10; structure/hierarchy sound. Applied robustness fixes: CSS line-height variables and exact min-height reserves, single-column reset, bidi isolation, inset focus ring, height 100%, uniform pro tags row; verified all 18 cards equal per mode/language at 1440 (419/497/382/460px), 1024/768 rows equal, axe 0. |
| 18 | ui_ux_design | Success | Owner-organization logos placement on landing page | 1452 prompt + 2900 completion · $0.03217 | Advised bottom provenance band after #paths (not hero/header/dark footer), eyebrow «نهادهای تولیدکننده» / PUBLISHED BY, remove redundant heading/intro/cards, flat co-brand lockup TUMS then EMRI with logical divider, original colors, 56/52px heights, alt-only names, EN-only small EMRI caption. Implemented as `#owners` / `.landing-owners`. |
| 19 | ui_ux_design | Success | Client asked logos larger and at top, ownership importance | 1291 prompt + 3887 completion · $0.04172 | Superseding advice: landing only, full-width owner band above the header in normal flow (not sticky, not inside header), remove bottom band; label «مالک و تولیدکننده» / OWNED AND PUBLISHED BY (client insists on ownership); TUMS 80px / EMRI 76px high at 1440, 64/60 ≤1100, 52/48 ≤720, no recoloring, logical divider, no cards, alt-only names, EN-only EMRI caption. Implemented with body[data-tab='home'] visibility. |
| 20 | ui_ux_design | Success | Calculator page redesign blueprint (KPI explanation, visual scale, attractive editorial layout) | usage footer not captured in transcript | Advised intro 3-step explainer, 4-card tool selector, "what is this score / how it helps" public/pro block, single inset interpretation scale preview + result marker, kept form/result/clinical logic. Implemented `.calc-intro`, `.calc-about`, `.calc-tab` cards, SVG scales. |
| 21 | ui_ux_design | Success | Review calculator redesign | 1710 prompt + 2213 completion · $0.02581 | Score 8/10; flow sound. Quick corrections applied: scale "not a diagnosis" note under result, localized terminal tick labels 5+/40+/50+/120+, scale-first mobile order, tick legibility, no horizontal overflow in English header after hiding elder label. Kept existing FIB-4 age≥65 logic and formula/prep copy unchanged. |
| 22 | ui_ux_design | Success | Feature ideation for the lab encyclopedia | 1256 prompt + 1972 completion · $0.02250 | Ranked next features: My Checklist/Print Sheet, Compare Tests (2–3), Report Glossary Lookup, related tests, saved/recent, question-prep card, package→test chips, deep-link state. Top 3 safety/implementation constraints included. |
| 23 | ui_ux_design | Success | Evaluate interactive "Anatomy of a lab report" signature feature | 1255 prompt + 2102 completion · $0.02379 | Verdict: build as compact opt-in teaching plate after #data (not hero/modal). Six callouts, dataset-only fields, no invented sample value/flag, illustrative badge, semantic rows/buttons, keyboard + reduced-motion + elderly + print/no-JS fallback. Rank #3.5. |
| 24 | ui_ux_design | Success (2 provider attempts) | Clinical review of expanded public/pro calculator explanations and result-based lab-topic suggestions | 3574 prompt + 6551 completion · $0.07620 | Approved hedged educational framing. Recommended: remove troponin/CRP suggestions; FIB-4 mid/high add HbA1c; BMI under CBC/TSH/VitD + routine-checkup; BMI overweight FBS/Lipid; BMI obese FBS/HbA1c/Lipid/LFT + fatty-liver; Framingham mid/high Lipid/FBS/HbA1c/Creat; eGFR notes for normal albumin and G4/G5 earlier discussion; 3 public cards, technical brief order, 10×10 pictograph with filled/outlined dots. |
| 25 | ui_ux_design | Success | Visual hierarchy for risk-score result dashboard | 1367 prompt + 2470 completion · $0.02643 | Recommended result hierarchy: headline → scale → insight cards → pictograph (Framingham) → related test chips → links → specialist technical sections; active legend with aria-current and "your result" tag; filled vs outlined dots; no gauges/speedometers/red fills; technical sections Model → Formula/coefficients → Thresholds → Validity → Limitations → Reference; print/motion/a11y notes. |
| 26 | ui_ux_design | Success | Review implemented risk-score upgrade | 1359 prompt + 1851 completion · $0.02149 | Score 8.5/10; public/pro views sufficiently informative and attractive. Edge-case/a11y checks: pictograph rounding, exact risk in aria-label, all-band axe coverage, 375/768 overflow, formula direction, hedged wording. Applied/fixed; verified 20 result states 0 axe and no overflow at 1440; 375/768 no page overflow after mobile header audience switch hidden. |

Known successful advisor cost: **$0.97884** across 24 captured successful calls (26 tool calls total: 25 successful responses + 1 initial timeout; call 20 usage footer not captured). All captured calls within per-call cap.

## Key feedback intentionally deferred

- No framework rewrite, no backend/auth/order integration.
- No new chart types or fake population curve.
- Mobile-specific redesign deferred per user request to focus on desktop; responsive fallback kept.
- Grouped search sections with match highlighting, hash-encoded filter queries, and full dialog history integration were judged beyond this static UI scope. Current search is ranked with per-option group labels and keyboard support.
- No fabricated reviewer names, review dates, prices, or medical claims.
- The full call-9 “Clinical Atlas Index” redesign (new cool palette, one-screen three-door home, numbered pagination replacing load-more) was **not applied** because the client explicitly froze the current page. Do not apply it without a new direct request.
- Mobile polish, a side-drawer detail instead of the current detail sheet, and dark mode remain out of scope.

## Rubric snapshot

Senior's first desktop critique estimated **8.2/10** before the detail/visual/accessibility passes. The formal final review scored **9.1/10**, with explicit review-status transparency named as the main trust blocker; that blocker was implemented (unreviewed status visible in the evidence strip and result-reader source line). The client then deemed the current page “perfect” and froze further UI changes. Rubric:

- Visual hierarchy & typography (20%)
- Data-viz clarity (20%)
- Usability / scan speed (20%)
- Clinical / academic trust (20%)
- Consistency / localization (10%)
- Polish / accessibility / motion (10%)

## Final state at UI freeze

- Kept current paper/ink-blue/teal/magenta editorial system, hero + three-path home, six tabs at freeze (seven after the later approved additions), load-more behavior (no redesign applied).
- Added bold English lab-report names on cards and detail hero.
- Added anatomical body atlas from MIT Body Atlas with D3 hotspot overlay; attribution and licenses included.
- Replaced custom icon strokes with Lucide (ISC) symbol sprite; no emoji.
- Added audience accent distinction (public teal / specialist cobalt) and hero mode flag.
- Added `CLINICAL_REVIEW_STATUS = 'unreviewed'` transparency and removed fabricated review date.
- At the freeze: 10 senior MCP calls total: 9 successful responses + 1 initial timeout fixed in harness config.
- Call 10 follow-up: added Health Icons filled organ/lab glyphs in existing category markers and three prep wells, while keeping the approved anatomical atlas image/hotspots and layout intact.

## Post-freeze approved additions (calls 11–13)

- Client explicitly requested a floating «از هوش مصنوعی بپرسید» demo on pages, a separate tab for risk scores/KPIs, and «روش جدید آزمایش» badges; these were added without redesigning the existing six tabs, home hero/paths, palette, body map, or load-more behavior.
- New tab `#calculators`: FIB-4, Framingham 10-year general CVD risk (D’Agostino 2008 lab model), BMI, eGFR (CKD-EPI 2021); plain/pro interpretations, validation, source notes and test links. Formula details: `docs/CLINICAL_TOOLS.md`.
- Floating non-modal Ask-AI popover (static demo, no network/LLM): two dataset-backed animated samples (fatty liver; FBS 118 meaning), prompt chips, typing dots, streamed text, action chips, reduced-motion fallback, near-bottom-only auto-scroll. Pattern references: `docs/AI_CHAT_REFERENCES.md`.
- Modern-method badges on hs-Troponin I and hs-CRP only; HbA1c removed after wording review. Troponin detail sheet includes a visible chest-pain emergency note.
- Advisor correction applied: «روش جدید آزمایش» label kept at client's explicit wording, but restricted to newer high-sensitivity assays; no claim that long-standing HbA1c is a “new method”.

## Bilingual follow-up (call 15)

- Client requested full English/Persian bilingual platform with SVG country flags from GitHub: Great Britain flag for English, Iran flag for Persian.
- Added `js/i18n.js`, `en-ui.js`, `en-data-tests.js`, `en-data-packages.js`; vendored `assets/icons/flags/ir.svg` and `gb.svg` from MIT circle-flags. Header/mobile flag switch persists `medlab_lang`, reloads preserving hash and updates `html lang/dir`.
- English mode uses Latin digits and a Latin system font stack because the self-hosted FaNum font maps ASCII digits to Persian glyphs; Persian mode unchanged. Dataset overlay covers all 18 tests/meta and 10 packages/conditions; UI dictionary/patterns cover static/dynamic strings; calculators/AI use source-level English branches.
- QA: English 7 tabs + 18/18 test sheets + dialogs + calculators + AI demos show 0 Persian text/attrs, ECharts options no Persian, 0 console errors, no overflow; flag switch and Persian regression pass; axe zero on English home/tests/calculators/CBC detail.
- Version 1 was the untouched baseline until the client requested its removal on 2026-12-21; the repository root is now the only active site.

## Lab-test card redesign follow-up (calls 16–17)

- Client said all pages are perfect except the lab-test boxes on `#tests`; scope kept to `.test-card*` markup/CSS only.
- New structure: `.test-card-top` holds only abbreviation + category; `.tc-title` holds fixed 2-line title + bold English name (hidden in English mode); `.test-summary` 3-line; `.tc-range` is the single inset block containing range head, D3 glyph and pro-only one-line critical note (hairline + magenta dot); `.tc-tags` holds modern badge + quiet LOINC in pro (public modern badge sits in top row); `.tc-foot` holds `.tc-meta` facts + text CTA.
- Equal-height fix: title/EN/summary/footer reserves defined via `--lh-title`, `--lh-en`, `--lh-sum`; pro critical note nowrap ellipsis with full text in DOM/title; all 18 cards measured equal height per mode/language at 1440: fa public 419px, fa pro 497px, en public 382px, en pro 460px. Rows remain equal at 1024/768; axe 0 in fa/en × public/pro; card focus outline solid; card click opens `#test/cbc`; 0 console errors.
- Screenshots: `docs/screenshots/tests.png`, `tests-cards-fa-public.png`, `tests-cards-fa-pro.png`, `tests-cards-en-public.png`, `tests-cards-en-pro.png`, `tests-cards-fa-public-all.png`.

## Owner-organization band follow-up (call 18)

- Client supplied TUMS and EMRI logos from the former `UI/version1/logo/` (v1 later removed; copies retained in `assets/logos/`) and stated the platform is for these two organizations, then clarified they are like owners.
- Senior advised: keep owners at bottom of landing as provenance band after #paths (not hero/header/dark footer), wording «نهادهای تولیدکننده» / PUBLISHED BY, drop redundant title/intro, replace cards with one flat co-brand lockup (TUMS parent first, EMRI second, logical hairline divider), original colors, 56px/52px height, alt-only names, small `EMRI · TUMS` caption in English only.
- Implemented `#owners` sibling section in home (`TAB_SECTIONS.home = ['home','paths','owners']`), `.landing-owners` / `.owners-row`; removed old `.landing-partners` markup/CSS. Logo copies in `assets/logos/`, provenance `assets/logos/SOURCE.md`. English alt/eyebrow via i18n exact entries.

## Owner band superseded by top placement (call 19)

- Client then said logos were too small and asked to put them at top; also stressed it is important to show the platform belongs to these two organizations.
- Call 19 advised a landing-only top owner band above the header in normal flow, removed from bottom; label «مالک و تولیدکننده» / OWNED AND PUBLISHED BY (ownership wording per client), larger marks TUMS 80px / EMRI 76px at 1440 (64/60 ≤1100; 52/48 ≤720; 44 ≤380), flat lockup no cards, original colors, logical divider, alt-only names, EN-only `EMRI · TUMS` caption.
- Implemented `#owners` before `<header>`, shown only via `body[data-tab='home'] .landing-owners { display:block }`; `TAB_SECTIONS.home` restored to `['home','paths']`. Old bottom placement removed.

## Calculator-page redesign follow-up (calls 20–21)

- Client said the «خطرسنجی» page was too simple and asked for explanations of each KPI/risk score (public vs specialist), what it is/how it helps, and more graphical/attractive results.
- Implemented section intro «از عدد تا تصمیم» with a 3-step ordered flow; 4-card tab selector with icon, tool name, clinical question and index; a two-column "این شاخص چیست؟ / WHAT IS THIS SCORE?" + "طیف تفسیر / INTERPRETATION SCALE" block before inputs; public/pro paragraphs; preview band legends.
- Results now include an inline SVG band scale with marker + value label, localized tick labels, visible numeric range legend, and an explicit educational/not-diagnosis note before the existing public/pro result, links and notes. Age ≥65 FIB-4 scale switches to the 2.0 threshold bands. Existing form logic, formulas, validation and copy remain unchanged.
- Verified at 1440×900: fa/en no horizontal overflow, all four calculators render scales (FIB-4 3 bands, Framingham 3, BMI 4, eGFR 6), axe zero on result states in both languages, elder mode still switches to single-column calculator layout, 0 console errors. Intermediate redesign screenshots were superseded by the final result-dashboard screenshots listed below (`risk-score-fib4-public-fa.png`, `risk-score-framingham-public-fa.png`, `risk-score-fib4-pro-fa.png`, `risk-score-framingham-public-en.png`, `risk-score-framingham-pro-en.png`).

## Feature ideation for next iteration (calls 22–23)

- Call 22 ranked next additions: (1) My Checklist / Print Sheet, (2) Compare Tests 2–3 side-by-side, (3) Report Glossary Lookup, (4) related tests from shared existing tags, (5) saved/recent tests, (6) doctor-visit question-prep card, (7) package→test drill-down chips, (8) deep-link/share-by-URL state. Top 3 reuse existing dataset fields; checklist stores only test IDs; compare uses a real table and session-only selection; glossary reuses the existing search index and never interprets numeric results.
- Call 23 evaluated an interactive "Anatomy of a lab report" / «خواندن برگهٔ آزمایش» teaching plate. Build it as a compact opt-in inline section after `#data`, not a hero/modal; use only existing dataset fields and no invented sample value or abnormal flag; show an «نمونهٔ آموزشی، نه نتیجهٔ واقعی» badge; six numbered callouts (name/abbr, result+unit, reference range, flag legend, method note, prep caveat) with a plain numbered fallback, accessible buttons/live panel, keyboard, elderly/reduced-motion/print support; link to real test sheet and glossary. Ranked #3.5, after glossary and before related tests. Do not add upload/OCR/value interpretation.

## Risk-score result dashboard upgrade (calls 24–26)

- Call 24 clinically reviewed the expanded explanation/suggestion strategy. Applied: troponin and CRP are never suggested; result-specific topics use only existing dataset tests/packages; max 4 chips plus optional package; hedged wording and generic disclaimer; FIB-4 mid/high adds HbA1c; BMI mappings follow the review; Framingham mid/high adds Creat; eGFR includes albumin-note and earlier-discussion wording for G4/G5. No new diagnostic/treatment claims.
- Call 25 supplied the visual hierarchy. Implemented: public 3-card insight block (At a glance / What it does not mean / Typical next step), active legend row (`aria-current`, border/tint, «نتیجهٔ شما» tag), Framingham 10×10 filled-vs-outlined pictograph, test chips + package buttons, and four sectioned specialist cards (Model & calculation with formula/coefficients, Thresholds/interpretation, Validity/limitations, Reference). No gauges/speedometers/red fills added.
- Call 26 reviewed the implemented result (8.5/10). Fixed/verified: pictograph filled count and exact risk in aria-label; 20 result states across fa/en × public/pro × bands have 0 axe violations and 0 horizontal overflow at 1440; 375/768 fa/en no page overflow; mobile header audience switch hidden ≤520 but still available in mobile menu; formula/coefficient direction and wrap verified; eGFR uses rounded value consistently.
- Final verification evidence: FIB-4, Framingham, BMI (4 bands), eGFR (G1/G5) render; package button opens the package dialog; related test chip opens its detail page; active legend is correct; no console errors; raw-hex count 0 in both CSS files. Screenshots: `risk-score-fib4-public-fa.png`, `risk-score-framingham-public-fa.png`, `risk-score-fib4-pro-fa.png`, `risk-score-framingham-public-en.png`, `risk-score-framingham-pro-en.png`, `risk-score-framingham-public-mobile-fa.png`.
