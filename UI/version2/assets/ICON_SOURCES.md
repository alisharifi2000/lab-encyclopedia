# Icon and illustration sources

## Health Icons — organ and lab glyphs (selected)

- Repository: [resolvetosavelives/healthicons](https://github.com/resolvetosavelives/healthicons)
- License: **CC0 1.0 Universal** for SVG/PNG assets (`LICENSES/healthicons-CC0.txt`); website code is MIT.
- Variant: `public/icons/svg/filled-24px/...` (24×24 grid, filled glyphs)
- Local originals: `assets/icons/healthicons/`
- Inline sprite: `#hi-*` symbols in `index.html`; standalone copy: `assets/icons/healthicons-sprite.svg`
- Selected files: `body/blood-cells`, `body/heart-organ`, `body/liver`, `body/thyroid`, `body/bone`, `body/spleen`, `body/kidneys`, `body/blood-drop`, `body/antibody`, `body/bladder`, `body/lungs`, `body/stomach`, `body/pancreas`, `body/dna`, `devices/test-tubes`, `devices/microscope`, `devices/syringe`, `medications/pills-2` (mapped to `#hi-pills`).
- Integration: only inside existing icon slots — test-card/detail category marks (replacing the colored dot where mapped) and three preparation icon wells (biotin → pills, urine collection → bladder, phlebotomy → test tubes). `categoryMark()` in `js/app.js` falls back to the original dot if a symbol is missing. No layout, copy, or color-system changes.

## Lucide — interface icons (ISC)

- Repository: [lucide-icons/lucide](https://github.com/lucide-icons/lucide)
- License: ISC (`LICENSES/lucide-ISC.txt`)
- Inline `#icon-*` symbols in `index.html`; standalone sprite: `assets/icons/lucide-sprite.svg`
- Icons cover navigation, actions, date/time, tube/droplet, and UI controls. No emoji.
- Added for the Ask-AI/calculator layer: `sparkles`, `bot`, `user-round`, `rotate-ccw`, `message-circle`, `send`, `calculator`.

## Body Atlas — anatomical illustration (MIT)

- Repository: [thehuanlwd/body-atlas](https://github.com/thehuanlwd/body-atlas)
- File: `assets/anatomy-body.svg`; details in `assets/ANATOMY_SOURCE.md`, licenses in `assets/anatomy-LICENSE.txt` and `assets/anatomy-THIRD_PARTY_NOTICES.md`.

## circle-flags — language switch flags (MIT)

- Repository: [HatScripts/circle-flags](https://github.com/HatScripts/circle-flags)
- Files: `assets/icons/flags/ir.svg` (Persian) and `gb.svg` (English); license: `assets/icons/flags/circle-flags-LICENSE.txt`.
- Used only in the header/mobile language switch; flag SVGs are circular, 512×512 viewBox, displayed at 22px.

## Candidates reviewed but not used

- `giavinh79/react-body-highlighter` / `soroojshehryar/react-muscle-highlighter` (MIT): good muscle maps, but muscle-group focus rather than organs; Body Atlas was the better fit.
- `triplom/human-body-interactive`, `eMahtab/human-anatomy`, `Innoplexus-opensource/human-body-organs-mapping-library`: anatomy visuals were not selected because no clear repository license was identified.
- Stock lab photography was not added because it would change the approved visual language and add weight/licensing risk.
