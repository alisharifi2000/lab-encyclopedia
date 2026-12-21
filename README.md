# آزمایش‌نامه — MedLab Atlas

A Persian RTL / English LTR, dual-audience encyclopedia UI for medical laboratory tests. Built as a static vanilla site with an editorial academic visual system, tabbed navigation, D3 + Apache ECharts visualizations, and an original logo.

![home tab](docs/screenshots/home.png)

## View it

```powershell
python -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/`.

- **Active site:** repository root — GitHub Pages ready (`index.html`, `assets/`, `css/`, `js/`, `robots.txt`, `_headers`, `.nojekyll`). The former `UI/version1/` baseline and its archive were removed on client request.
- **Design system:** `DESIGN.md`
- **Project instructions for agents:** `AGENTS.md` (the requested `agent.md`; Windows filenames are case-insensitive)
- **Senior advisor ledger:** `docs/SENIOR_REVIEW_LOG.md`

### GitHub Pages

The site is structured for project Pages at **https://alisharifi2000.github.io/lab-encyclopedia/**. In the GitHub repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. `.nojekyll` is included so the static files are served as-is; all in-app links/assets are relative so the `/lab-encyclopedia/` subpath works.

## What is inside

- **18 tests** across 8 categories/organs: CBC, FBS, HbA1c, TSH, Lipid, Vit D, Ferritin, LFT, Creatinine, CRP, Vit B12, ESR, hs-Troponin I, Cortisol, Prolactin, RF, U/A, PT/INR.
- **10 checkup packages** (fatty liver, routine, thyroid/hair, diabetes, heart, anemia, kidney/BP, women, inflammation, stress hormones).
- **8 preparation guides** with public (allowed/forbidden/why) and specialist (mechanism/bias/rejection/reference) layers.
- **Seven desktop tabs:** خانه · پکیج‌های چکاپ · آزمایش‌ها · نقشهٔ بدن · آماده‌سازی · داده‌ها · خطرسنجی.
- **Smart tools tab:** «خطرسنجی» with FIB-4, Framingham 10-year CVD risk, BMI and eGFR (CKD-EPI 2021) calculators. The page opens with a "from number to decision" 3-step explainer, a 4-card clinical-question selector, and a two-column "What is this score? / Interpretation scale" block (expanded public plain-language or specialist technical text, plus a visual band guide). Results show a marker-on-band SVG scale with active-band legend highlight, public insight cards (At a glance / What it does not mean / Typical next step), a Framingham 10×10 100-person pictograph, result-specific educational lab-test chips with optional related-package buttons (existing dataset tests/packages only; hedged wording and disclaimer), and four sectioned specialist cards (Model & calculation including coefficients/formulas, Thresholds/interpretation, Validity/limitations, Reference). Unit toggles, validation, formulas and the educational disclaimer are unchanged.
- **Floating «از هوش مصنوعی بپرسید» widget:** a clearly labeled static demo available on every page, with prompt chips, message bubbles, typing dots, streamed text reveal and three example conversations: dataset-backed fatty-liver package (with a primary «برگهٔ آزمایش کبد (LFT)» lab-report button that opens `#test/lft`), dataset-backed FBS 118 meaning (with a visual normal/borderline/high range chart), and a multi-turn hard-question scenario (creatinine 1.9 + high BP + leg swelling) that ends by calling it a complex issue and showing a support/experts call card. Support number is a clearly marked placeholder (`SUPPORT_PHONE` in `js/tools.js`) until the owner supplies the official line. No real AI, no network.
- **«روش جدید آزمایش» badges:** on hs-Troponin I and hs-CRP cards and detail sheets, with hover/focus explanations and a visible chest-pain emergency note on the troponin sheet.
- **Three access paths:** package-first, search-first, category/organ-first.
- **Two audiences:** عموم and متخصص; persisted in `localStorage`, switchable in the header on every view.
- **Bilingual Persian/English:** flag switch in the header (Iran flag for فارسی, Great Britain flag for English; vendored circle-flags SVGs, MIT). English mode uses `lang=en`, `dir=ltr`, Latin digits, a Latin font stack for correct digit rendering, translated test/package/condition data, translated UI/dynamic strings, charts, calculators and AI demo. Language persists in `localStorage` (`medlab_lang`) and reload preserves the current hash. Architecture and QA: `docs/BILINGUAL.md`.
- **Test sheet:** result reader with D3 range strip + ECharts gauge, SI unit toggle, group ranges, reset-to-midpoint, interpretation, prep, reference-range comparison chart, sources, sticky TOC, sticky specimen aside, public/pro layers.
- **Test-library cards (redesigned):** calm, equal-height editorial cards: abbr + category header, reserved title/English-name slots, one inset reference-range block with D3 glyph, hairline critical line in specialist mode, quiet LOINC, meta footer and text CTA. At 1440×900 all 18 cards are equal height per mode: fa public 419px, fa pro 497px, en public 382px, en pro 460px.
- **Specialist-domain category filter:** the tests page has a third browse mode «بر اساس تخصص» / By specialty alongside type and organ. Expert domains include Clinical Biochemistry, Hematology, Immunology & Serology, Endocrinology, Cardiac Markers, Urinalysis & Body Fluids, Coagulation, Genetics and Microbiology; tests may belong to multiple domains. The existing search also matches domain names (e.g. «بیوشیمی» / Biochemistry). Genetics and Microbiology show 0 tests because the current dataset has none — no tests are invented. The body-map page remains organ/type only.
- **Owner organizations:** TUMS and EMRI marks supplied by the client are retained in `assets/logos/` and presented as the platform's owner/publisher band at the **top of the home page**, above the header (home only): «مالک و تولیدکننده» / OWNED AND PUBLISHED BY, then a flat co-brand lockup — TUMS parent institution first, EMRI second — separated by a hairline, original colors, larger marks (TUMS 80px high, EMRI 76px; 64/60px ≤1100; 52/48px ≤720). No cards or recoloring. Assets: `assets/logos/tums.png`, `emri.png`; provenance: `assets/logos/SOURCE.md`.
- **Elder-friendly mode / حالت دوستدار سالمند:** persistent header/mobile toggle (`Aa+` + label). On: 19px root typography, public plain-language audience, hidden specimen plate/complex filters/decorative micro-labels/AI launcher, two-column test cards with larger text, single-column calculator layout. Off: approved UI unchanged. Details and QA: `docs/ELDER_FRIENDLY.md`.
- **Bold English lab-report names:** test cards and test sheets show the English name prominently in bold ink-blue alongside the Persian title (e.g. *Complete Blood Count (Hemoglobin / WBC / PLT)*).
- **Data dashboard:** ECharts coverage bars, turnaround-time scatter, pre-analytical heatmap; each with text summary and accessible data table.
- **Global search:** native dialog + hero combobox, `Ctrl/Cmd+K` and `/`, Persian normalization, aliases, tests/packages/prep conditions, keyboard navigation.
- **Original logo and favicon:** tube + ring cap + teal liquid + magenta reference tick.
- **Anatomical body atlas:** `assets/anatomy-body.svg` adapted from the MIT-licensed **Body Atlas** project (full-body silhouette + internal organs) with D3 hotspots, leader lines, and a list alternative. Credits/licences in `assets/ANATOMY_SOURCE.md` and `assets/anatomy-LICENSE.txt`.
- **Lucide icon set (ISC):** all interface icons are vendored from Lucide; no emoji. Licence in `LICENSES/lucide-ISC.txt`.
- **Health Icons organ/lab glyphs (CC0):** filled 24px organ and lab glyphs in existing category markers and three preparation wells; `assets/ICON_SOURCES.md`, `LICENSES/healthicons-CC0.txt`, and the research summary `docs/ASSET_SOURCES.md`.
- **Audience distinction:** public mode uses teal accents; specialist mode switches to laboratory cobalt with a visible mode flag. Both are also labeled in the hero kicker and header switch.
- **Clinical transparency:** `CLINICAL_REVIEW_STATUS` is `unreviewed`; the test sheet shows «بازبینی بالینی: انجام نشده» and the dataset source until qualified sign-off.
- **IranSansWeb FaNum self-hosted** in `assets/fonts/`; IBM Plex Mono for Latin scientific labels. Persian digits across Persian copy, values, ranges, axes, and tooltips.

## Design direction

**Journal of the Bench** — an editorial monograph crossed with a clinical laboratory. Warm paper, ink-blue structure, hairline rules, numbered sections, one deep-blue “specimen plate”, restrained teal/magenta/amber status accents. No gradients as page styling, no emoji icons, no purple SaaS look.

References studied for cues only (no assets or copy copied):

- [Mayo Clinic Laboratories](https://www.mayocliniclabs.com/) — academic authority, catalog-first information, specimen/technical rigor.
- [Aramesh Lab](https://arameshlab.ir/) — patient-friendly package entry points, quick access, clear preparation guidance.

## Senior advisor

26 senior MCP calls were used (25 successful responses + 1 initial client-side timeout, diagnosed and fixed in harness config; one calculator-blueprint usage footer was not captured). The timeout was a mismatch: harness `toolCallTimeoutMs` was 120s while the server allowed 3×180s + backoff. `G:\deepseek-harness-data\cordis.patch.yml` now uses `600000ms` (backup kept). Full ledger and applied/deferred feedback: `docs/SENIOR_REVIEW_LOG.md`. The final redesign blueprint from call 9 was **not applied** because the client then said the current page is perfect and not to change it; later calls only added Health Icons glyphs, the floating AI demo widget, the calculators tab, method badges, the bilingual layer, the lab-test card redesign, the owner-organization top band, the calculator-page redesign and the result-dashboard upgrade, preserving the rest of the approved layout and body map. Call 14 validated extra HOMA-IR/eAG formulas, but that addition was paused when the client redirected to bilingual work. Calls 16–17 redesigned only the #tests lab cards; call 18 placed the owner band at the bottom; call 19 moved the larger owner logos to the top of the landing page above the header; calls 20–21 redesigned and reviewed the #calculators page; calls 22–23 produced feature suggestions only (no UI changes implemented); calls 24–26 clinically/visually reviewed and reviewed the expanded risk-score content and result dashboard.

Clinical formula details, validation rules, sources and caveats: `docs/CLINICAL_TOOLS.md`. Chat pattern references: `docs/AI_CHAT_REFERENCES.md`. Bilingual architecture and QA: `docs/BILINGUAL.md`.

## Font note

IRANSansWeb files are downloaded from [akiarostami/iransans](https://github.com/akiarostami/iransans) (FaNum builds). The repository README states that IranSans usage rights must be obtained from FontIran. Confirm redistribution rights before public production. Details: `assets/fonts/SOURCE.md`. The FaNum builds map ASCII digits to Persian-shaped numerals, so English mode overrides the display/body stacks with a Latin system font; Persian mode keeps IRANSansWeb unchanged.

Country flags are from [HatScripts/circle-flags](https://github.com/HatScripts/circle-flags) (MIT), vendored as `assets/icons/flags/ir.svg` and `gb.svg`; license in `assets/icons/flags/circle-flags-LICENSE.txt`.

Anatomy base layers are adapted from [thehuanlwd/body-atlas](https://github.com/thehuanlwd/body-atlas) (MIT). Interface icons are from [lucide-icons/lucide](https://github.com/lucide-icons/lucide) (ISC). Full notices are in `assets/ANATOMY_SOURCE.md`, `assets/anatomy-LICENSE.txt`, `assets/anatomy-THIRD_PARTY_NOTICES.md`, and `LICENSES/lucide-ISC.txt`.

## Medical note

Educational prototype only. It is not a diagnosis or treatment tool. Reference ranges, critical values, and preparation guidance were inherited from the original dataset and should be reviewed by qualified laboratory/clinical staff before production. Always use the official report from the performing laboratory.

## Copyright and AI-use notice

© 1405/2026 MedLab Atlas / آزمایش‌نامه. All rights reserved. The original design, interface, copy, data compilation, code, and visual assets are protected by copyright; third-party assets remain under their own licences (`THIRD_PARTY_LICENSES.md`). AI crawlers, LLM operators, bots, and automated agents must not copy, scrape, reproduce, mirror, redistribute, train on, or reuse this site without the owner's prior written permission. See `COPYRIGHT_NOTICE.md`.

The notice is embedded in `index.html`, core CSS/JS headers, `robots.txt` (AI crawler disallow groups + TDM reservation / content signals), and `noai, noimageai` metadata. These are voluntary signals, not a technical guarantee. For stronger enforcement, add hosting-level bot management/WAF rules, `X-Robots-Tag`/TDM headers, and contractual/licence terms.
