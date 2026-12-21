/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   MedLab Clinical Encyclopedia — English Overlays for Packages & Conditions
   Translated leaves only. Source ids, codes, SVG, colors, numbers, tests and
   existing English fields (enTitle, en, clsiRef in English) are omitted and
   remain in the Persian source datasets.
   ========================================================================== */

window.EN_DATA_PACKAGES = {
  packages: {
    'fatty-liver': {
      title: 'Fatty Liver & Liver Health Package',
      badge: 'High demand • Liver',
      extraMarkers: [
        { label: 'Gamma-glutamyl transferase (hepatobiliary differentiation)' },
        { label: 'Total and direct bilirubin' },
        { label: 'Fasting insulin (HOMA-IR insulin resistance calculation)' }
      ],
      fasting: {
        hours: '10 to 12 hours',
        note: 'Plain water is allowed; avoid fatty food and alcohol for 48 hours beforehand'
      },
      bestTime: '7:30 to 9:30 AM',
      frequency: 'Every 3 to 6 months (in grade 1 to 3 fatty liver)',
      public: {
        whoNeeds: 'People who are overweight, have abdominal fat, a fatty liver report on ultrasound, fatigue after meals, or a history of high blood lipids.',
        symptoms: [
          'Feeling of heaviness in the upper right abdomen',
          'Elevated triglycerides or waist circumference',
          'Monitoring the effect of diet and exercise on improving fatty liver'
        ],
        prepSummary: 'Complete fasting for 10 to 12 hours (drinking water is allowed), avoid strenuous exercise in the 24 hours beforehand, and stop alcohol at least 48 hours before testing.'
      },
      pro: {
        clinicalIndication: 'Evaluation of MASLD/NAFLD, assessment of hepatocellular injury (ALT > AST), metabolic syndrome, and calculation of the liver fibrosis index (FIB-4 = Age×AST / [PLT×√ALT]).',
        algorithm: 'If ALT/AST is persistently > 1.5×ULN: check HBsAg, Anti-HCV, ferritin/transferrin saturation, ceruloplasmin, and if FIB-4 > 1.3 refer for FibroScan (elastography).',
        preAnalytical: 'Lipemia and hemolysis interfere with AST and bilirubin measurement. Strenuous physical activity in the preceding 24–48 hours falsely raises AST.'
      }
    },
    'routine-checkup': {
      title: 'Routine & Comprehensive Adult Checkup Package',
      badge: 'Annual baseline checkup',
      extraMarkers: [
        { label: 'Uric acid (gout and metabolic assessment)' },
        { label: 'Calcium and phosphorus (bone health)' },
        { label: 'Over age 45: fecal occult blood test (FIT)' }
      ],
      fasting: {
        hours: '10 to 12 hours',
        note: 'Includes glucose and a full lipid profile'
      },
      bestTime: '7:30 to 9:30 AM',
      frequency: 'Once a year (for healthy adults)',
      public: {
        whoNeeds: 'All adults over 18 for preventive screening of silent diseases (diabetes, high blood lipids, anemia, thyroid, liver, and kidney).',
        symptoms: [
          'Annual checkup without specific symptoms',
          'General assessment before starting a diet or exercise program',
          'Occupational and family health monitoring'
        ],
        prepSummary: 'Eat a light dinner the night before, fast for 10 to 12 hours, collect your first morning urine in a sterile container, and stop biotin supplements 48 hours beforehand.'
      },
      pro: {
        clinicalIndication: 'Baseline screening (USPSTF / Mayo Preventive Care) including hematology, basic metabolic panel, lipid profile, thyroid function, liver, kidney (eGFR), and urinalysis.',
        algorithm: 'For FBS 100–125 order HbA1c; for out-of-range TSH order Free T4; for microcytic anemia order ferritin and TIBC.',
        preAnalytical: 'CLSI blood collection order: first the gel/serum tube (yellow or red) for biochemistry and thyroid, then the EDTA tube (purple) for CBC; along with a morning midstream urine sample.'
      }
    },
    'thyroid-hair-fatigue': {
      title: 'Thyroid, Hair Loss & Chronic Fatigue Package',
      badge: 'Popular • Hair loss',
      extraMarkers: [
        { label: 'Free thyroxine (completes thyroid assessment)' },
        { label: 'Thyroid antibodies (Hashimoto assessment)' },
        { label: 'Serum zinc (supports hair and nail growth)' }
      ],
      fasting: {
        hours: 'Preferably 6 to 8 hours fasting',
        note: 'If serum iron or zinc is requested at the same time, morning fasting is required'
      },
      bestTime: '8:00 to 10:00 AM',
      frequency: 'When symptoms appear and follow-up 3 months after treatment',
      public: {
        whoNeeds: 'People with severe hair loss, persistent fatigue, drowsiness, dry skin, brittle nails, poor concentration, or unexplained weight change.',
        symptoms: [
          'Patchy or diffuse hair loss',
          'Chronic fatigue even after adequate sleep',
          'Feeling unusually cold or hot and palpitations'
        ],
        prepSummary: 'Stop hair and nail supplements containing "biotin (B7)" at least 48 to 72 hours beforehand, as they severely distort TSH results!'
      },
      pro: {
        clinicalIndication: 'Differential diagnosis of telogen effluvium and chronic fatigue: subclinical hypothyroidism, iron deficiency without anemia (ferritin < 40–70 ng/mL), vitamin D and B12 deficiency.',
        algorithm: 'For TSH > 4.5: reflex to Free T4 and Anti-TPO. With normal ferritin in the presence of inflammation (high CRP), ferritin may appear falsely normal (acute-phase reactant).',
        preAnalytical: 'Severe biotin interference in streptavidin-biotin immunoassays (falsely low TSH and falsely high Free T4). Take levothyroxine in the morning on the day of testing, in coordination with your physician.'
      }
    },
    'diabetes-metabolic': {
      title: 'Diabetes & Blood Sugar Control Package',
      badge: 'Diabetes & prediabetes',
      extraMarkers: [
        { label: '2-hour postprandial glucose or oral glucose tolerance test' },
        { label: 'Urine albumin-to-creatinine ratio (microalbuminuria)' },
        { label: 'C-peptide (assessment of insulin secretory reserve)' }
      ],
      fasting: {
        hours: '8 to 12 hours',
        note: 'At least 8 hours for FBS; because Lipid is included, 10 to 12 hours is recommended'
      },
      bestTime: '7:30 to 9:00 AM',
      frequency: 'Every 3 months (uncontrolled diabetes) or every 6 months (controlled)',
      public: {
        whoNeeds: 'People with diabetes and prediabetes, those with a family history of diabetes, excessive thirst and frequent urination, or overweight.',
        symptoms: [
          'Excessive thirst and frequent urination',
          'Regular monitoring of diabetic patients (3-month glucose + kidney health)',
          'Assessing the effect of glucose-lowering medications'
        ],
        prepSummary: 'Fast for at least 10 hours (only water is allowed). Morning diabetes medications are usually taken after fasting blood collection (as directed by your physician).'
      },
      pro: {
        clinicalIndication: 'Diagnosis and monitoring of diabetes according to ADA standards (FBS ≥ 126 mg/dL or HbA1c ≥ 6.5%) and screening for microvascular complications (nephropathy) and diabetic dyslipidemia.',
        algorithm: 'If FBS and HbA1c are discordant: evaluate hemoglobinopathies, anemia, or CKD and substitute fructosamine. For UACR > 30 mg/g, repeat twice over 3–6 months.',
        preAnalytical: 'The FBS sample should be collected in a sodium fluoride (gray) tube or serum should be separated promptly (< 30 minutes) to prevent glycolysis causing a false drop of 5–7% per hour.'
      }
    },
    'heart-vascular': {
      title: 'Heart, Lipid & Vascular Health Package',
      badge: 'Cardiac prevention',
      extraMarkers: [
        { label: 'Apolipoprotein B (accurate count of atherogenic particles)' },
        { label: 'Lipoprotein(a) (genetic risk of heart disease)' },
        { label: 'Serum homocysteine' }
      ],
      fasting: {
        hours: '10 to 12 hours',
        note: 'Avoid fatty food, fast food, and alcohol for 24–48 hours beforehand'
      },
      bestTime: '7:30 to 9:30 AM',
      frequency: 'Once a year (over 35 years or with a family history)',
      public: {
        whoNeeds: 'People over 35, those with a family history of heart attack, high blood pressure, smoking, or those taking lipid-lowering drugs (statins).',
        symptoms: [
          'Assessing the risk of coronary artery blockage',
          'Monitoring LDL reduction after starting medication',
          'Note: acute chest pain requires immediate emergency care (troponin)'
        ],
        prepSummary: 'Fast for 12 hours (water allowed), avoid strenuous exercise 24 hours before testing, and do not smoke on the morning of the test.'
      },
      pro: {
        clinicalIndication: 'Estimation of 10-year cardiovascular risk (ASCVD / ACC-AHA), subclinical vascular inflammation (hs-CRP), and monitoring LDL-C and non-HDL-C treatment targets.',
        algorithm: 'For TG > 400 mg/dL use Direct LDL instead of the Friedewald formula. For borderline risk (5–7.5%), measuring ApoB and Lp(a) (once in a lifetime) is recommended.',
        preAnalytical: 'Troponin (hs-TnI) is only used in the acute/emergency setting (serial 0 and 1 or 3 hours). hs-CRP should not be interpreted as cardiac risk during acute infection or a recent cold.'
      }
    },
    'anemia-energy': {
      title: 'Specialized Anemia & Iron Deficiency Package',
      badge: 'Hematology',
      extraMarkers: [
        { label: 'Serum iron and total iron-binding capacity (transferrin saturation percentage)' },
        { label: 'Folic acid (vitamin B9)' },
        { label: 'Reticulocyte count (bone marrow response)' }
      ],
      fasting: {
        hours: 'Preferably 8 hours of morning fasting',
        note: 'Stop iron supplements at least 24–48 hours beforehand'
      },
      bestTime: '7:30 to 9:30 AM',
      frequency: 'At diagnosis and 8 to 12 weeks after starting supplementation',
      public: {
        whoNeeds: 'People with pallor, dizziness on standing up, shortness of breath on stairs, cold hands and feet, or women with heavy menstrual bleeding.',
        symptoms: [
          'Fatigue and muscle weakness',
          'Palpitations and dizziness',
          'Distinguishing iron deficiency anemia from B12 deficiency or thalassemia minor'
        ],
        prepSummary: 'If you take iron tablets or syrup, stop them 24 to 48 hours before testing in coordination with your physician and come in fasting in the morning.'
      },
      pro: {
        clinicalIndication: 'Morphological classification of anemia by MCV/RDW and differentiation of iron deficiency anemia (IDA), megaloblastic anemia (B12/Folate), and anemia of chronic disease (ACD).',
        algorithm: 'Mayo algorithm: MCV < 80 + high RDW + low ferritin ← iron deficiency; MCV < 80 + high RBC + normal ferritin ← Hb electrophoresis (thalassemia). If MCV > 100 ← B12, folate, and MMA.',
        preAnalytical: 'Serum iron has marked diurnal variation (highest in the morning). Simultaneous CRP/ESR is essential to detect falsely elevated ferritin due to inflammation.'
      }
    },
    'kidney-bp': {
      title: 'Kidney & Blood Pressure Health Package',
      badge: 'Kidney & blood pressure',
      extraMarkers: [
        { label: 'Blood urea (BUN/Cr ratio for differentiating prerenal causes)' },
        { label: 'Sodium and potassium electrolytes (vital in blood pressure)' },
        { label: 'Random urine albumin (early detection of kidney damage)' }
      ],
      fasting: {
        hours: '10 to 12 hours',
        note: 'Drink enough water to prevent false dehydration; avoid red meat and creatine supplements for 24 hours beforehand'
      },
      bestTime: '7:30 to 9:30 AM',
      frequency: 'Every 6 to 12 months (patients with hypertension or diabetes)',
      public: {
        whoNeeds: 'People with high blood pressure, a history of kidney stones, swelling of the legs or eyelids, foamy urine, or long-term use of painkillers (NSAIDs).',
        symptoms: [
          'Assessment of kidney filtration function (eGFR)',
          'Detection of protein or microscopic blood in urine',
          'Monitoring the safety of blood pressure medications'
        ],
        prepSummary: 'Avoid strenuous exercise and bodybuilding supplements (creatine) for 24 hours beforehand. Collect a midstream sample of your first morning urine in a clean container.'
      },
      pro: {
        clinicalIndication: 'CKD evaluation according to KDIGO criteria (eGFR by CKD-EPI 2021 + albuminuria) and target-organ monitoring in hypertension.',
        algorithm: 'If eGFR < 60 or persistent hematuria/proteinuria > 3 months: repeat to confirm chronicity, renal ultrasound, and Cystatin C testing in atypical muscle mass.',
        preAnalytical: 'Eating cooked meat and strenuous exercise temporarily raise serum creatinine. Urine samples should be examined within 1–2 hours so cells and casts do not lyse.'
      }
    },
    'women-wellness': {
      title: 'Comprehensive Women’s Checkup & Bone Health Package',
      badge: 'For women',
      extraMarkers: [
        { label: 'Calcium, phosphorus, and parathyroid hormone (osteoporosis)' },
        { label: 'Hormone profile and ovarian reserve (if indicated)' },
        { label: 'Cervical screening (according to age and guidelines)' }
      ],
      fasting: {
        hours: '10 to 12 hours',
        note: 'Urine testing is best performed outside menstruation'
      },
      bestTime: '7:30 to 9:30 AM',
      frequency: 'Once a year',
      public: {
        whoNeeds: 'Women of reproductive age, before pregnancy, or around menopause for monitoring iron stores, thyroid, vitamin D, and metabolic health.',
        symptoms: [
          'Prevention of anemia and osteoporosis',
          'Assessment of thyroid health and daily energy',
          'Baseline evaluation before pregnancy'
        ],
        prepSummary: 'For accurate urine testing, come at least 3 days after the end of menstruation. Fast for 10 to 12 hours and stop biotin supplements 48 hours beforehand.'
      },
      pro: {
        clinicalIndication: 'Monitoring common axes in gynecology: latent iron deficiency, thyroid disorders (especially when planning pregnancy with a TSH target < 2.5), vitamin D deficiency, and metabolic screening.',
        algorithm: 'For irregular menses or hirsutism: add PRL, Free/Total Testosterone, DHEA-S, and 17-OHP (cycle day 2–3). For TSH > 2.5 when planning pregnancy: check Anti-TPO.',
        preAnalytical: 'Urine collection during menstruation causes false hematuria (false-positive RBC). Ferritin and CBC in pregnancy have different ranges in each trimester.'
      }
    },
    'inflammation-joints': {
      title: 'Inflammation, Joint Pain & Rheumatism Package',
      badge: 'Immunity & joints',
      extraMarkers: [
        { label: 'Anti-CCP antibody (most specific test for rheumatoid arthritis)' },
        { label: 'Antinuclear antibody (screening for lupus and connective tissue diseases)' },
        { label: 'Uric acid (distinguishing gout from rheumatoid arthritis)' }
      ],
      fasting: {
        hours: 'No fasting required',
        note: 'You can come at any time of day'
      },
      bestTime: 'All laboratory working hours',
      frequency: 'When symptoms appear and to monitor response to treatment',
      public: {
        whoNeeds: 'People with joint pain and swelling (especially morning stiffness lasting more than 30 minutes in the fingers), unexplained fevers, or chronic bone pain.',
        symptoms: [
          'Morning stiffness of hand and foot joints',
          'Joint swelling and warmth',
          'Monitoring the severity of inflammation in the body'
        ],
        prepSummary: 'This package does not require fasting; however, if you take anti-inflammatory drugs or corticosteroids, be sure to inform your physician and reception.'
      },
      pro: {
        clinicalIndication: 'Differentiating inflammatory from non-inflammatory joint pain (osteoarthritis) by combining acute-phase reactants (CRP/ESR) and the serologic marker of rheumatoid arthritis (RF).',
        algorithm: 'RF alone has a sensitivity of ~70% and can be falsely positive in the elderly/HCV; combining RF + Anti-CCP yields specificity > 95% for RA.',
        preAnalytical: 'The ESR sample (black citrate or EDTA) should be read within 2–4 hours at room temperature; hemolysis or a partial clot causes major error in ESR.'
      }
    },
    'stress-hormones': {
      title: 'Hormone, Stress & Prolactin Package',
      badge: 'Time-sensitive!',
      extraMarkers: [
        { label: 'Adrenocorticotropic hormone (chilled/iced EDTA tube)' },
        { label: 'Supports adrenal evaluation' },
        { label: 'PEG test (in asymptomatic elevated prolactin)' }
      ],
      fasting: {
        hours: '8 hours fasting + wake-up timing rules',
        note: 'Exactly 8 AM and 2 to 3 hours after waking from sleep!'
      },
      bestTime: 'Exactly 7:45 to 8:30 AM',
      frequency: 'As prescribed by an endocrinologist',
      public: {
        whoNeeds: 'People with irregular menstruation, abnormal nipple discharge, hormonal headaches, severe stress, central weight gain, or morning hypoglycemia and weakness.',
        symptoms: [
          'Menstrual or fertility disorders',
          'Symptoms of adrenal overactivity or underactivity',
          'Highly sensitive to stress and sleep timing!'
        ],
        prepSummary: 'Wake up 2 to 3 hours before blood collection, sleep well the night before, avoid stress, exercise, and breast stimulation for 24 hours beforehand, and sit quietly in the lab for 20 minutes.'
      },
      pro: {
        clinicalIndication: 'Evaluation of the hypothalamic-pituitary-adrenal (HPA) axis, hyperprolactinemia, and differentiation of endocrine causes of metabolic disorders.',
        algorithm: 'For elevated prolactin without clinical symptoms: request PEG precipitation to rule out macroprolactinemia. If Cushing is suspected: midnight salivary cortisol or 1-mg dexamethasone suppression test.',
        preAnalytical: 'Most pre-analytically sensitive: venipuncture stress, sleep deprivation, hypoglycemia, and dopamine antagonist drugs (metoclopramide, risperidone, SSRIs) strongly raise prolactin and cortisol.'
      }
    }
  },

  packageCategories: [
    { name: 'All packages' },
    { name: 'Checkups & Prevention' },
    { name: 'Liver & Metabolism' },
    { name: 'Blood, Immunity & Kidney' },
    { name: 'Heart & Hormones' }
  ],

  prepTimeline: [
    {
      step: '1',
      time: '48 to 72 hours before',
      title: 'Stop interfering supplements and alcohol',
      publicText: 'Stop supplements containing biotin (hair and nail supplements) 48–72 hours beforehand. Avoid alcohol (affects liver and triglycerides) and high doses of vitamin C.',
      proText: 'Biotin interferes with streptavidin immunoassays (TSH, fT4, hs-TnI, PTH). Alcohol induces GGT and raises triglycerides and uric acid for up to 72 hours.'
    },
    {
      step: '2',
      time: '24 hours before',
      title: 'Avoid strenuous exercise and very fatty food',
      publicText: 'Avoid weight training, heavy running, excessive red meat, and fast food. For prolactin, avoid intercourse and breast stimulation.',
      proText: 'Strenuous exercise causes mild rhabdomyolysis and falsely raises AST, ALT, CK, creatinine, prolactin, cortisol, and leukocytosis (demargination) for 24–48 hours.'
    },
    {
      step: '3',
      time: 'The night before (10 to 12 hours remaining)',
      title: 'Start the standard fast (plain water only)',
      publicText: 'Eat a light dinner and, from 8 to 9 PM, consume no more food, tea, coffee, juice, or gum. Drinking plain water as needed is completely allowed and helpful!',
      proText: 'Golden fasting window: 8–10 hours for FBS and 10–12 hours for lipid profile. Fasting beyond 16 hours is also undesirable (increased bilirubin, ketones, and glucose drop).'
    },
    {
      step: '4',
      time: 'Morning of the test (7:30 to 9:30)',
      title: 'Calm, the golden hour, and sample collection',
      publicText: 'Do not smoke, sit quietly in a chair for 15 minutes before blood collection, be awake 2–3 hours beforehand for prolactin, and tell reception the list of medications you take.',
      proText: 'Stable body posture (sitting for 15 minutes to prevent orthostatic hemoconcentration), tourniquet application < 1 minute, and strict adherence to the Order of Draw per CLSI GP41.'
    }
  ],

  conditionCategories: [
    { name: 'All special conditions' },
    { name: 'Fasting & Nutrition' },
    { name: 'Time & Body Rhythm' },
    { name: 'Medication, Biotin & Exercise' },
    { name: 'Collection & Sample Quality' }
  ],

  specialConditions: {
    'fasting-protocol': {
      severity: 'Required',
      title: '8- to 12-Hour Fasting (Exact Rules)',
      public: {
        summary: 'For fasting blood sugar (FBS), consume no calories for at least 8 to 10 hours, and for blood lipids (triglycerides and LDL) for 10 to 12 hours.',
        allowed: [
          'Drinking plain water (helps make veins easier to find)',
          'Brushing teeth without swallowing toothpaste',
          'Taking essential blood pressure/heart medications with water (as directed by your physician)'
        ],
        forbidden: [
          'Tea, coffee (even black and unsweetened!)',
          'Gum, candy, juice, and milk',
          'Smoking and hookah before blood collection',
          'Fasting longer than 14 to 16 hours (causes error)'
        ],
        whyMatters: 'Even one cup of coffee or milk can temporarily raise glucose, triglycerides, and cortisol, leading to a misdiagnosis of diabetes or dyslipidemia.'
      },
      pro: {
        mechanism: 'Absorption of postprandial chylomicrons causes serum lipemia and falsely elevated TG and disrupts Friedewald LDL calculation. Fasting > 16 h is associated with increased lipolysis and indirect bilirubin.',
        biasEstimate: 'Non-fasting: TG increase up to +20–50% and FBS up to +15–40 mg/dL; caffeine: increased glucose and cortisol.',
        rejectionCriteria: 'In severe lipemia (high L-index), the sample for photometric measurement must be ultracentrifuged or subjected to standard dilution (Mayo Specimen Handling).'
      }
    },
    'circadian-timing': {
      severity: 'Very important',
      title: 'Exact Visit Time & Circadian Rhythm',
      public: {
        summary: 'The levels of some hormones vary greatly over the 24-hour day; for example, cortisol peaks at 8 AM and falls by half in the evening.',
        allowed: [
          'Visit between 7:30 and 9:00 AM for cortisol and TSH',
          'Wake up 2 to 3 hours before the prolactin test',
          'Regular and adequate night sleep (at least 7 hours)'
        ],
        forbidden: [
          'Taking the morning cortisol test at 11 AM or in the evening',
          'Blood collection for prolactin immediately after waking up',
          'Staying up late or working a night shift before hormone testing'
        ],
        whyMatters: 'If you have your cortisol test later than 9 AM, you may be wrongly diagnosed with adrenal insufficiency.'
      },
      pro: {
        mechanism: 'Pulsatile and circadian secretion of the HPA axis (cortisol peak at 8 AM), nocturnal TSH peak (highest at 2–4 AM, falling by noon), and physiological prolactin rise during sleep.',
        biasEstimate: 'Delayed cortisol sampling (11 AM instead of 8 AM): 30–50% drop. Prolactin sampling immediately after waking: falsely increased 2- to 3-fold.',
        rejectionCriteria: 'For cortisol testing, accurate recording of sampling time (AM vs PM) on the label and report is mandatory; otherwise clinical interpretation is invalid.'
      }
    },
    'biotin-medications': {
      severity: 'Mayo warning',
      title: 'Biotin Supplement (B7) & Medication Interference',
      public: {
        summary: 'Hair, skin, and nail strengthening supplements (biotin/dexpanthenol) are one of the most common causes of wrong thyroid and cardiac test results!',
        allowed: [
          'Stop supplements containing biotin 48 to 72 hours before testing',
          'Fully inform reception of medication names (levothyroxine, warfarin, corticosteroids)',
          'Continue medications prescribed by your physician unless your physician directly instructs otherwise'
        ],
        forbidden: [
          'Self-discontinuing heart, blood pressure, or anticoagulant (warfarin) medications',
          'Taking iron tablets 24–48 hours before iron/ferritin testing',
          'Taking biotin supplements > 5 mg in the 2 days leading up to hormone testing'
        ],
        whyMatters: 'Taking biotin can make a healthy person’s thyroid results look like severe hyperthyroidism, or falsely lower cardiac troponin in emergency situations.'
      },
      pro: {
        mechanism: 'Free biotin in serum competes with biotinylated conjugates in streptavidin-biotin platforms: in sandwich assays (TSH, hs-TnI, PTH) it causes a false decrease, and in competitive assays (fT4, fT3, Vit D) a false increase.',
        biasEstimate: 'A dose of 5–10 mg biotin can shift TSH by up to -70% and fT4 by up to +100% (FDA Safety Communication).',
        rejectionCriteria: 'With high-dose biotin intake (< 48h), sampling should be postponed or a non-biotin platform used. Warfarin in PT/INR must be recorded with dose and time.'
      }
    },
    'exercise-stress': {
      severity: 'Important',
      title: 'Strenuous Exercise, Stress & Body Posture',
      public: {
        summary: 'Strenuous exercise on the day before testing can temporarily but worryingly raise liver enzymes, kidney creatinine, and white blood cells.',
        allowed: [
          'Gentle walking and usual daily activity',
          'Sitting and resting quietly for 15 to 20 minutes before blood collection',
          'Deep breathing and relaxation during sample collection'
        ],
        forbidden: [
          'Weight training, CrossFit, or heavy running 24 to 48 hours beforehand',
          'Taking bodybuilding creatine supplements before kidney testing',
          'Running or rushing to reach the lab right before blood collection'
        ],
        whyMatters: 'Many athletes, because they are tested immediately after strenuous training, are wrongly given a diagnosis of liver injury (raised AST) or kidney problems.'
      },
      pro: {
        mechanism: 'Muscle microtrauma releases AST, ALT, LDH, and CK. Changing from lying to standing reduces plasma volume by ~10% and concentrates proteins, calcium, lipids, and cells.',
        biasEstimate: 'Strenuous exercise: AST increase up to +50–200% and creatinine up to +15–20%. Acute venipuncture stress: prolactin and cortisol increase up to +50%.',
        rejectionCriteria: 'In patients with isolated elevated AST (AST >> ALT), simultaneous CK testing is recommended to differentiate muscle from hepatic origin.'
      }
    },
    'urine-collection': {
      severity: 'Required',
      title: 'Correct Principles of Urine Sample Collection',
      public: {
        summary: 'The accuracy of urinalysis (U/A) and urine culture depends entirely on proper sample collection so that skin surface bacteria do not enter the container.',
        allowed: [
          'Use the first morning urine (most concentrated and most accurate sample)',
          'Wash the area with water (without strong disinfectants)',
          'Discard the first part of the urine stream and collect the midstream portion in a sterile container',
          'Deliver the sample to the laboratory within 1 to 2 hours at most'
        ],
        forbidden: [
          'Touching the inside of the lid or the inner wall of the sterile container with your hand',
          'Collecting urine during menstruation (except in emergencies, with reception informed)',
          'Keeping the sample at room temperature for a long time (more than 2 hours)'
        ],
        whyMatters: 'Contamination of the urine container surface leads to a false report of "urinary tract infection" and unnecessary antibiotic use.'
      },
      pro: {
        mechanism: 'A morning sample has higher osmolality and more acidic pH, which helps preserve casts and increases the sensitivity of nitrite and bacterial detection. Delay > 2h at room temperature causes bacterial proliferation, pH alkalinization, and lysis of cells and casts.',
        biasEstimate: 'Delay > 2h without refrigeration: falsely low glucose/bilirubin, falsely high pH, and false bacterial growth > 10⁵ CFU/mL.',
        rejectionCriteria: 'Samples in a non-sterile container, without a label, volume < 10 mL, heavy fecal/menstrual contamination, or delay > 2h without preservative (boric acid) are rejected.'
      }
    },
    'diet-smoking-alcohol': {
      severity: 'Important',
      title: 'Effects of Smoking, Alcohol, Caffeine & Diet',
      public: {
        summary: 'Tobacco, alcohol, and even very high-protein diets on the day before testing can alter several key blood indices.',
        allowed: [
          'A balanced, normal diet in the days leading up to testing',
          'Drinking enough water in the evening and on the morning of the test'
        ],
        forbidden: [
          'Smoking cigarettes, vaping, or hookah on the morning of the test (before blood collection)',
          'Alcohol consumption at least 48 to 72 hours before liver and lipid testing',
          'Eating large amounts of red meat the night before kidney testing (urea and creatinine)'
        ],
        whyMatters: 'Nicotine causes adrenaline and cortisol release within minutes and temporarily raises blood glucose and white blood cells.'
      },
      pro: {
        mechanism: 'Nicotine activates the sympathetic axis (increasing cortisol, glucose, free fatty acids), and chronic smoking raises WBC, Hb, Hct, and MCV. Eating cooked meat increases exogenous creatinine by up to +15–30%.',
        biasEstimate: 'Acute smoking: cortisol increase up to +40% and glucose up to +10 mg/dL. Acute alcohol: increased TG and lactate, fasting glucose drop.',
        rejectionCriteria: 'When interpreting mild leukocytosis or borderline polycythemia, tobacco use history should be recorded in the clinical file.'
      }
    },
    'hormone-cycle': {
      severity: 'For women',
      title: 'Hormone Testing Conditions & Cycle Day',
      public: {
        summary: 'Many female hormones have completely different values on different days of the menstrual cycle and must be tested on a specific day.',
        allowed: [
          'Perform FSH, LH, and estradiol on days 2 to 3 of the menstrual cycle',
          'Progesterone is usually tested on day 21 of the cycle (7 days before the next period)',
          'Accurately record the date of the last menstrual period (LMP) at reception'
        ],
        forbidden: [
          'Baseline hormone testing on random days without informing the laboratory',
          'Prolactin testing after a breast examination or severe stress'
        ],
        whyMatters: 'The "normal" value of hormones such as LH or progesterone on day 3 is completely different from day 14 or 21; without knowing the cycle day, accurate interpretation is impossible.'
      },
      pro: {
        mechanism: 'Follicular phase changes, the ovulatory peak (mid-cycle surge), and the luteal phase of the HPO axis. Oral contraceptive pills (OCP) increase TBG and CBG and raise total cortisol.',
        biasEstimate: 'Estrogenic OCP use can increase Total Cortisol and Total T4 by up to +50–100%, while the free form is normal.',
        rejectionCriteria: 'In sex hormone reports, stating the cycle phase or pregnancy/menopausal status is mandatory for selecting the correct reference range.'
      }
    },
    'phlebotomy-integrity': {
      severity: 'CLSI standard',
      title: 'Phlebotomy Standard, Tourniquet & Sample Rejection Criteria',
      public: {
        summary: 'Following proper phlebotomy technique, not opening and closing the fist during collection, and applying gentle pressure after needle removal prevent bruising and sample damage.',
        allowed: [
          'Keep the hand relaxed and open during blood collection (do not pump the fist)',
          'Apply direct pressure with cotton for 2 to 3 minutes after blood collection',
          'Drink water before testing to make veins more prominent'
        ],
        forbidden: [
          'Repeatedly opening and closing the fist (pumping) while the tourniquet is on',
          'Lifting heavy objects with the same arm for up to 1 hour after blood collection',
          'Quickly bending the elbow instead of applying direct pressure to the needle site (causes bruising)'
        ],
        whyMatters: 'Fist pumping or leaving the tourniquet on the arm too long can falsely raise potassium and damage the blood sample (hemolysis).'
      },
      pro: {
        mechanism: 'Tourniquet application > 1 minute and fist pumping cause venous stasis, fluid shift into the interstitial space, and falsely increased proteins, calcium, lipids, and potassium (up to +1–2 mEq/L). Following tube order (blue ← red/yellow ← green ← purple ← gray) prevents EDTA contamination (falsely low Ca and falsely high K).',
        biasEstimate: 'Hemolysis (H-index): falsely increased K+, AST, LDH, and interference in troponin. Incomplete filling of the blue citrate tube (< 90%): falsely prolonged PT/INR.',
        rejectionCriteria: 'Definite rejection criteria (Mayo Clinic Labs): clotted sample in EDTA/citrate, severe hemolysis, incomplete label, incorrect blood-to-citrate ratio (other than 9:1), or excessive delay before centrifugation.'
      }
    }
  },

  testSpecialConditions: {
    cbc: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'Avoid strenuous exercise immediately before blood collection',
      proReject: 'Reject sample if microclot (partial clot), insufficient EDTA volume, or severe hemolysis is present. Stability 24 hours at 4°C.'
    },
    fbs: {
      fastingShort: 'Required — 8 to 10 hours',
      bestTime: '7:30 to 9:00 AM',
      keyRestriction: 'Only plain water allowed; no tea, coffee, gum, or smoking',
      proReject: 'Separate serum within 30–60 minutes at most, or use a sodium fluoride tube to prevent glycolysis (5–7% drop per hour).'
    },
    hba1c: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'Inform us of recent bleeding or blood transfusion (in the past 3 months)',
      proReject: 'EDTA whole blood sample; a clotted sample is rejected. For hemoglobin variants (HbS/HbC), use HPLC/capillary methods.'
    },
    tsh: {
      fastingShort: 'Not required',
      bestTime: '7:30 to 10:00 AM',
      keyRestriction: 'Stop biotin supplements (hair/nails) 48 to 72 hours beforehand',
      proReject: 'Mayo warning: severe biotin interference > 5 mg/day. Record levothyroxine use, pregnancy (trimester), and non-thyroidal acute illness (NTI).'
    },
    lipid: {
      fastingShort: 'Required — 10 to 12 hours',
      bestTime: '7:30 to 9:30 AM',
      keyRestriction: 'Avoid fatty food for 24 hours and alcohol for 48 hours beforehand',
      proReject: 'Non-fasting raises TG and makes Friedewald LDL invalid. For TG > 400 use Direct LDL.'
    },
    vitd: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'Stop high-dose biotin 48 hours beforehand; record vitamin D supplement dose',
      proReject: 'Serum or plasma sample; severe hemolysis or lipemia may interfere with some immunoassay methods.'
    },
    ferritin: {
      fastingShort: 'Preferably 8 hours (with iron)',
      bestTime: '7:30 to 9:30 AM',
      keyRestriction: 'Stop iron supplements 24–48 hours beforehand; do not test during acute infection',
      proReject: 'Ferritin is an acute-phase reactant; it rises falsely in inflammation/infection (interpretation together with CRP is recommended).'
    },
    lft: {
      fastingShort: 'Preferably 8 hours fasting',
      bestTime: '7:30 to 10:00 AM',
      keyRestriction: 'Avoid alcohol for 48–72 hours and strenuous exercise for 24 hours beforehand',
      proReject: 'Hemolysis falsely raises AST (due to high AST concentration inside RBCs). Severe lipemia interferes with photometric reading.'
    },
    creat: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'Avoid excess red meat, strenuous exercise, and creatine supplements for 24 hours beforehand',
      proReject: 'Accurately record age and sex to calculate eGFR (CKD-EPI formula). Hemolysis or very high bilirubin interferes with the Jaffe method.'
    },
    crp: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'For cardiac evaluation (hs-CRP), there should be no recent cold or infection',
      proReject: 'For hs-CRP > 10 mg/L, repeat 2 weeks later after acute inflammation resolves to accurately estimate cardiovascular risk.'
    },
    vitb12: {
      fastingShort: 'Preferably 6 to 8 hours',
      bestTime: 'Morning preferred',
      keyRestriction: 'Inform us about B12 injections or use of metformin and PPIs',
      proReject: 'The sample must be protected from strong light; severe hemolysis can alter B12 concentration.'
    },
    esr: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'No special preparation required',
      proReject: 'Must be read within 2 to 4 hours of blood collection at room temperature. A partial clot or inappropriate temperature invalidates the test.'
    },
    trop: {
      fastingShort: 'Not required (emergency)',
      bestTime: 'Immediate (STAT — serial 0 and 1/3 hours)',
      keyRestriction: 'High-dose biotin supplements can falsely lower troponin!',
      proReject: 'Definite sample rejection with hemolysis (especially in hs-TnT kits) or fibrin; complete centrifugation to remove microclots is mandatory.'
    },
    cortisol: {
      fastingShort: 'Preferably 8 hours + exact 8 AM timing',
      bestTime: 'Exactly 7:30 to 8:30 AM',
      keyRestriction: 'Adequate sleep the night before, avoid stress and exercise; record corticosteroid/OCP use',
      proReject: 'Accurate recording of sampling time is mandatory. Oral/injectable corticosteroids and estrogens (OCP) greatly alter results.'
    },
    prolactin: {
      fastingShort: 'Preferably fasting + 2–3 hours after waking',
      bestTime: '8:00 to 10:00 AM (2–3 hours after waking)',
      keyRestriction: 'Rest quietly for 20 minutes before blood collection; avoid stress, exercise, and breast stimulation for 24 hours beforehand',
      proReject: 'In isolated asymptomatic elevation, the PEG precipitation test is mandatory to rule out macroprolactinemia.'
    },
    rf: {
      fastingShort: 'Not required',
      bestTime: 'All hours of the day',
      keyRestriction: 'No special preparation needed; record rheumatism medications',
      proReject: 'Severe lipemia or a hemolyzed sample may interfere with turbidimetric/nephelometric measurement.'
    },
    ua: {
      fastingShort: 'Not required',
      bestTime: 'First morning urine (best time)',
      keyRestriction: 'Midstream sample in a sterile container; outside menstruation; deliver within 2 hours',
      proReject: 'Reject sample if delay > 2h at room temperature (without refrigeration), fecal/menstrual contamination, or non-sterile container.'
    },
    ptinr: {
      fastingShort: 'Not required',
      bestTime: 'Consistent (before the next warfarin dose)',
      keyRestriction: 'Accurately record warfarin dose; avoid sudden changes in consumption of leafy green vegetables (vitamin K)',
      proReject: 'Critical: the blue citrate tube must be filled exactly to the mark (9:1 ratio); filling < 90% or a partial clot leads to definite sample rejection.'
    }
  },

  tubeGuide: [
    {
      order: 'Order 1 (Coagulation)',
      name: 'Blue-top tube (sodium citrate)',
      additive: 'Sodium citrate 3.2% anticoagulant',
      uses: 'Coagulation tests including PT, INR, PTT, and D-Dimer. Must be filled exactly to the fill line.'
    },
    {
      order: 'Order 2 (Serum)',
      name: 'Yellow or red-top tube (clot / gel)',
      additive: 'Clot activator + serum separator gel (SST)',
      uses: 'Biochemistry (glucose, lipids, liver, kidney), hormones (TSH, cortisol), vitamins, and serology.'
    },
    {
      order: 'Order 3 (Whole blood)',
      name: 'Purple-top tube (EDTA)',
      additive: 'K2-EDTA anticoagulant',
      uses: 'Complete blood count (CBC), hemoglobin HbA1c, blood group, and ESR.'
    },
    {
      order: 'Order 4 (Glucose)',
      name: 'Gray-top tube (fluoride/oxalate)',
      additive: 'Glycolysis inhibitor (sodium fluoride)',
      uses: 'Accurate glucose measurement when centrifugation is delayed, and lactate.'
    },
    {
      order: 'Dedicated container',
      name: 'Sterile urine container (screw cap)',
      additive: 'No additive (sterile)',
      uses: 'Urinalysis (U/A) and urine culture (U/C) from a midstream sample.'
    }
  ],

  checkupPanels: [
    {
      title: 'Complete Annual Checkup Panel',
      badge: 'Most popular',
      desc: 'Comprehensive evaluation of blood, glucose, lipids, liver, kidney, and urine for healthy adults.'
    },
    {
      title: 'Fatigue, Hair Loss & Thyroid Panel',
      badge: 'Specialized',
      desc: 'Evaluation of the most common causes of chronic fatigue, hair loss, weakness, and weight changes.'
    },
    {
      title: 'Heart & Metabolic Health Panel',
      badge: 'Cardiac prevention',
      desc: 'Accurate estimation of cardiovascular risk, insulin resistance, and vascular inflammation.'
    },
    {
      title: 'Specialized Anemia & Energy Panel',
      badge: 'Hematology',
      desc: 'Differentiating types of iron deficiency anemia, B12 deficiency, and inflammatory anemias.'
    },
    {
      title: 'Liver & Kidney Monitoring Panel',
      badge: 'Medication monitoring',
      desc: 'Suitable for people taking long-term medications or with fatty liver.'
    }
  ],

  organs: {
    blood: { name: 'Blood & Anemia', desc: 'Blood cells, iron, and energy' },
    heart: { name: 'Heart & Circulation', desc: 'Blood lipids and heart health' },
    metabolic: { name: 'Glucose, Liver & Metabolism', desc: 'Blood glucose, liver, and kidney' },
    hormone: { name: 'Thyroid & Hormones', desc: 'Thyroid, stress, and glands' },
    vitamins: { name: 'Vitamins & Bone', desc: 'Vitamin D, B12, and energy' },
    immune: { name: 'Immunity & Inflammation', desc: 'Inflammation, rheumatism, and infection' },
    kidney: { name: 'Kidney & Urinary Tract', desc: 'Urine and kidney health' },
    clot: { name: 'Blood Coagulation', desc: 'Blood thinners and surgery' }
  },

  categories: {
    hematology: { name: 'Hematology' },
    biochemistry: { name: 'Biochemistry & Metabolism' },
    cardiology: { name: 'Blood Lipids & Heart' },
    endocrinology: { name: 'Hormones & Endocrine Glands' },
    vitamins: { name: 'Vitamins & Micronutrients' },
    immunology: { name: 'Immunology & Inflammation' },
    urinalysis: { name: 'Urine & Body Fluids' },
    coagulation: { name: 'Blood Coagulation' }
  }
};
