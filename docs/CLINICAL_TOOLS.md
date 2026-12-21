# Clinical tools and Ask-AI demo

New surface: tab **خطرسنجی** (`#calculators`) plus a floating **از هوش مصنوعی بپرسید** widget on every page. Existing six tabs, home hero/paths, body map, palette and copy remain unchanged.

## Ask-AI static demo widget

- Implemented as a non-modal `<dialog popover="manual" role="dialog" aria-modal="false">` anchored bottom-left in RTL, with a pill launcher, sparkles icon, close/replay controls, two sample prompt chips, user/assistant bubbles, three-dot typing indicator, streamed text reveal and action chips.
- **Not a real AI service.** No network requests, no API key, no storage. Banner: «نمونهٔ آموزشی ثابت — هوش مصنوعی واقعی نیست و تشخیص پزشکی نیست.» stays pinned above the scrolling transcript. The transcript only auto-scrolls while the user is near the bottom (within 40px).
- `prefers-reduced-motion` shows the complete conversation immediately. Escape, outside click, hash navigation, and action clicks close it; focus returns to the launcher.
- **Demo 1 — fatty liver:** asks «برای کبد چرب چه آزمایشی بدم و چه کاری کنم؟» and answers from `TEST_PACKAGES['fatty-liver']`: LFT, Lipid, FBS, HbA1c, CBC; extra markers GGT, Bili T/D, Fasting Insulin; 10–12h fasting, water allowed, usual 48h fatty-food/alcohol avoidance unless clinician/lab says otherwise, usual visit window 7:30–9:30 (lab-dependent); advises clinician-directed cause/severity decisions and no self-starting drugs/supplements.
- **Demo 2 — FBS 118:** explains FBS as fasting blood sugar, usual adult fasting reference 70–99 mg/dL, borderline 100–125 mg/dL; says 118 sits in the prediabetes (IFG) range and is not a definite diagnosis; uses dataset interpretation text; mentions 8–10h fasting, clinician discussion about repeat testing/HbA1c and lab-to-lab range variation.
- Action buttons: open fatty-liver package dialog, FBS/LFT/HbA1c sheets; a „next sample“ chip switches the other demo.
- Pattern references (no code copied): `kokonut-labs/kokonutui` (MIT) AI chat/suggestions, `assistant-ui/assistant-ui` (MIT) chat thread blocks. Details: `docs/AI_CHAT_REFERENCES.md`.

## Calculators

All calculators are client-side, educational, with live validation (Persian/Arabic/Latin digits, `٫`/`.`/`,`), inline error box, clear/reset, no result shown for invalid input, plain (`aud-public-only`) and technical (`aud-pro-only`) result views, source/limitation notes and links to relevant test sheets.

### Calculator page UX (redesigned 2026-12-21)

- Intro band (`#calcIntro`): «از عدد تا تصمیم» / FROM NUMBER TO DECISION, a heading and lead explaining that these tools put a number in context rather than diagnose, plus a three-step ordered list: enter inputs → see the score band → decide with a doctor.
- Tool selector (`#calcTabs`): four accessible tab cards with icons, labels/sublabels, a clinical question and index; active card is ink-blue. Keyboard Arrow/Home/End and roving tabindex preserved.
- Explanation block (`#calcAbout`) before inputs: left card "WHAT IS THIS SCORE?" gives the question, public plain-language explanation or specialist technical explanation according to audience, and "How it helps"; right card "INTERPRETATION SCALE" shows a preview band scale with tick numbers and legend.
- Result panel: after the value/band chip, a marker-on-band SVG scale shows where the value falls (FIB-4 0–5 with age ≥65 override; Framingham 0–40%; BMI 10–50; eGFR 0–120 with G1–G5), followed by an explicit "educational, not a diagnosis" note before the existing plain/pro interpretation, links and source notes.
- Band legends repeat numeric ranges in text, so color is not the only cue; the SVG is `aria-hidden`, the wrapper has a generated `role="img"` label and the legend is visible. Terminal tick labels use "5+/40+/50+/120+" and Persian digits in fa mode. SVG ticks use monospace 10.5px; scales stay LTR in both languages.
- All formulas, validation, thresholds and public/pro copy are unchanged. Senior review score: 8/10; quick corrections applied (scale note, localized tick labels, scale-first mobile order via CSS order, tick legibility, line-height/accessibility checks).

### Result dashboard and related lab topics (2026-12-21)

- Public result cards: «در یک نگاه / AT A GLANCE» (expanded plain explanation), «چه چیزی را نشان نمی‌دهد؟ / WHAT IT DOES NOT MEAN» (per-tool limitation), «قدم بعدی / TYPICAL NEXT STEP» (band-specific, non-directive). The active band legend row has `aria-current="true"`, a border/tint and visible «نتیجهٔ شما / Your result» tag; the scale SVG has a generated `role="img"` label.
- Framingham: a 10×10 100-person pictograph (`role="img"`) with filled vs outlined dots, population-estimate caption and exact risk in the aria-label. Filled count = `max(1, round(risk))` for risk >0, clamped 0–100; below 0.5% uses "less than 1 in 100" wording.
- Result-specific lab topics (`CALC_RELATED` in `js/tools.js`) link only to existing dataset tests and packages. They are educational discussion topics, not test orders or diagnostic advice; every result shows the hedged disclaimer. Max 4 test chips + optional package button.
  - FIB-4: low → LFT, CBC; mid/high → LFT, CBC, Lipid, HbA1c; package `fatty-liver` for all bands. Age ≥65 above 2.0 maps to mid.
  - Framingham: low → Lipid, FBS; mid/high → Lipid, FBS, HbA1c, Creat. No heart-vascular package link (contains troponin, which is not routine risk screening); no CRP suggestions.
  - BMI: underweight → CBC, TSH, Vit D + `routine-checkup`; normal/overweight → FBS, Lipid; obesity → FBS, HbA1c, Lipid, LFT + `fatty-liver`.
  - eGFR: G1/G2 → Creat, U/A + `kidney-bp` + note that a normal eGFR does not rule out kidney damage and urine albumin is used for assessment; G3a–G5 → Creat, U/A, FBS, Lipid + `kidney-bp`; G4/G5 add an earlier-discussion note. `U/A` is not presented as an albumin test.
- Specialist brief: four `.calc-pro-section` cards — Model & calculation (substituted formula; Framingham coefficient list β_age/TC/HDL/SBP treated/untreated/smoker/diabetes + mean/S0), Thresholds/interpretation (educational bands, original paper 6–20% note), Validity/limitations, Reference. Formulas/coefficients use `lang="en" dir="ltr"` and wrap/scroll safely.
- Senior calls 24–26 (within the 5-call allowance) reviewed clinical safety, visual hierarchy and implemented upgrade; score 8.5/10. Verification: 20 result states (fa/en × public/pro × tool/band) — 0 axe violations, 0 horizontal overflow at 1440; 375/768 fa/en no page overflow after hiding header audience switch ≤520 (still available in mobile menu). All related test/package IDs validated against the dataset.

### FIB-4

`FIB-4 = (age × AST[U/L]) / (platelets[×10⁹/L] × √ALT[U/L])`

- Inputs: age 18–100, AST/ALT 5–2000 U/L, platelets 10–1000 ×10⁹/L. Raw platelets >1000 up to 1,000,000 are interpreted as cells/µL and divided by 1000 before validation (so 1001–9999 → <10 and rejected).
- Age <65: <1.30 low risk, 1.30–2.67 indeterminate, >2.67 high risk. Age ≥65: threshold 2.0 (McPherson 2017): <2.0 low, otherwise above threshold / further assessment; not labelled “high”. Age <35 caution.
- Not for acute hepatitis, known cirrhosis or non-hepatic thrombocytopenia; screening triage, not diagnosis. Sources: Sterling 2006; McPherson 2017.

### Framingham 10-year general CVD risk (D’Agostino 2008 laboratory model)

- Inputs: sex, age 30–74, total cholesterol 100–400 mg/dL (or 2.59–10.34 mmol/L), HDL 20–100 mg/dL (or 0.52–2.59 mmol/L), SBP 80–220 mmHg, BP treatment / smoker / diabetes flags. mmol/L × 38.67 for both TC and HDL.
- Model:
  - Men: β ln age 3.06117, ln TC 1.12370, ln HDL −0.93263, ln SBP untreated 1.93303, treated 1.99881, smoker 0.65451, diabetes 0.57367; mean 23.9802; S0(10y) 0.88936.
  - Women: β ln age 2.32888, ln TC 1.20904, ln HDL −0.70833, ln SBP untreated 2.76157, treated 2.82263, smoker 0.52873, diabetes 0.69154; mean 26.1931; S0(10y) 0.95012.
- `S = Σβ·ln(x) + indicator terms`; `risk = 1 − S0^exp(S − mean)`. Output clamped to 0.1–99.9% (shows `<0.1` / `>99.9` when needed).
- Bands: <10% low, 10–<20% intermediate, ≥20% high; pro note says original paper also used 6–20% intermediate and guideline cutoffs vary.
- Sample: male 50y, TC 200, HDL 50, SBP 120, untreated, non-smoker, no diabetes → 7.2%; female same → 4.0%; male with 5.17/1.29 mmol/L → 7.2% (unit conversion verified).
- Not for prior CVD, not validated in Iranian populations, omits family history/LDL/CKD/Lp(a), on-statin lipids may underestimate risk; population estimate, not individual certainty. Source: D’Agostino RB Sr et al., Circulation 2008;117:743–753.

### BMI

`BMI = kg / (m)²`; weight 20–300 kg, height 100–250 cm; rounded to one decimal **before** WHO classification: <18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, ≥30 obesity. Asian cutoffs (23 / 27.5) differ; not for children, pregnancy or athletes.

### eGFR (CKD-EPI 2021, race-free creatinine)

`eGFR = 142 × min(Scr/κ,1)^α × max(Scr/κ,1)^−1.200 × 0.9938^age × (1.012 if female)`

- Female κ 0.7, α −0.241; male κ 0.9, α −0.302. Scr 0.2–15 mg/dL or 17.7–1326 µmol/L (÷88.4).
- Rounded to integer **before** staging: G1 ≥90, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 <15. Sample: male 50y, Scr 1.0 → 92 (91.7) G1.
- G1/G2 need other kidney-damage markers (e.g. albuminuria) for CKD; CKD needs ≥3 months; not valid in AKI/unstable creatinine, pregnancy, dialysis or extreme muscle mass/diet. Source: Inker LA et al., NEJM 2021.

## «روش جدید آزمایش» badges

Shown only on **hs-Troponin I** and **hs-CRP** test cards and detail hero, with keyboard-focusable star pill and portal tooltip (`#floatingTip`, not clipped by card overflow). HbA1c was removed from the badge set because “new method” is not defensible for a long-standing standard assay.

- **hs-Troponin I:** high-sensitivity generation; ESC 0/1h and 0/2h algorithms for rapid ED assessment; clinical interpretation by physician only; chest pain needs urgent action. Detail hero also shows a visible emergency note.
- **hs-CRP:** more sensitive assay for low-grade inflammation and cardiovascular risk; not diagnostic alone; interpret with other risk factors.
