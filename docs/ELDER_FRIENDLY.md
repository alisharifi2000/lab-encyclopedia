# Elder-friendly mode / حالت دوستدار سالمند

## Toggle and persistence

- Header button (`.elder-toggle`, `Aa+` mark + «دوستدار سالمند» label) and mobile-menu button; exact English label via `EN_UI`: **Elder-friendly** / **Elder-friendly mode**.
- `localStorage.medlab_elder = 'on' | 'off'`; initial state is early-applied in the inline head script as `html[data-elder='on']` to avoid a flash.
- All `[data-toggle-elder]` buttons expose `aria-pressed`, update immediately, and announce the change through the existing live region + toast.
- Turning the mode on switches the audience to **public** (plain language) and hides the audience switch. Turning it off restores the normal approved UI; the audience remains public.
- No reload is required. The mode persists across tabs, language switch and reloads.

## What changes when on

- Root font size becomes **19px** (from 16px); type and rem-based spacing scale up. Card title/body and calculator layout get extra readability rules.
- Home: specimen plate, hero kicker and popular-search chips are hidden; hero copy takes the full reading width with the large headline, search and three paths.
- Tests: two-column cards instead of three; quick filters, A–Z index and type/organ/specialty filter row and the filter chips, English secondary names, modern-method pills, LOINC tags and metadata pills are hidden; search + readable cards remain. Card summaries are 19px; cards stay equal height.
- Floating Ask-AI demo launcher is hidden to remove a distraction.
- Audience switch, decorative micro labels (`.mono-label`, `.section-index`), brand Latin sublabel, footer spectrum and search shortcut hints are hidden. Calculator panel becomes single-column.
- Existing content, links, search, cards, tabs, language switch, owner band and all pages remain functional.

## What does not change

- Off state (`html[data-elder='off']` or unset) keeps the approved UI unchanged (apart from the new toggle button).
- Persian/English, public/specialist data logic, licenses, owner band, charts, calculator formulas and all existing tabs are untouched.

## QA evidence (1440×900)

- Off: root 16px, hero plate visible, audience switch visible, three-column tests grid; toggling off restores the original state.
- On: root 19px, hero plate hidden, hero H1 visible (top ~254px), 2-column tests cards equal height (470px), summary 19px, no horizontal overflow; AI launcher hidden, audience switch hidden.
- Persistence: reload keeps `data-elder=on`, root 19px and public audience; buttons remain pressed.
- All 7 tabs in Persian and English: no horizontal overflow, one visible panel each, no Persian leakage in English mode; detail sheet works.
- Axe WCAG 2A/AA/21A/AA: 0 violations in tests (English, elder on) and calculators (Persian, elder on).
- 1280/1024/820 home header fits; primary nav hides at the existing ≤1040 breakpoint. 0 console errors.

Screenshots: `docs/screenshots/elder-home-fa.png`, `elder-tests-fa.png`, `elder-home-en.png`, `elder-tests-en.png`.
