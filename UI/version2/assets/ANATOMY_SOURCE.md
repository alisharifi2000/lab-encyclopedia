# Anatomical illustration source

`anatomy-body.svg` is an adapted composite of the **male Body Atlas** base silhouette and non-reproductive organ layers.

- Repository: [thehuanlwd/body-atlas](https://github.com/thehuanlwd/body-atlas)
- License: MIT (`anatomy-LICENSE.txt`); additional third-party notice: `anatomy-THIRD_PARTY_NOTICES.md`
- Files used: `packages/body-atlas-assets/male/base.json` (`outerD`, `limbD`, `torsoD`), `packages/body-atlas-assets/male/organs.json` (kidneys, spleen, lungs, liver, gallbladder, stomach, heart, small intestine, large intestine, bladder), and `packages/body-atlas-assets/shared/defs.svg`
- Modifications: combined into one static SVG, omitted male reproductive organs, retained organ z-order/transforms, applied the site's paper/ink palette to the silhouette and lines, and removed interactive behavior. Hotspots and labels are our own D3 overlay.

The drawing is schematic and educational; it is not a diagnostic atlas or a precise clinical localisation tool. Body Atlas itself notes its figure is a schematic built to explain, not to diagnose.

Attribution text for external distribution: “Anatomical base layers adapted from Body Atlas (MIT License), github.com/thehuanlwd/body-atlas.”
