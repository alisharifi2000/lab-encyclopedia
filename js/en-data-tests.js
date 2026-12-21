/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   MedLab Clinical Encyclopedia — English overlay for Persian lab dataset
   Keys mirror LAB_TESTS (data.js) and TEST_AUDIENCE_META (clinical-meta.js).
   Only Persian-language string leaves are translated; all other fields are
   intentionally omitted and fall back to the source dataset.
   ========================================================================== */
window.EN_DATA_TESTS = {
  "tests": {
    "cbc": {
      "nameFa": "Complete Blood Count",
      "shortSummary": "Comprehensive evaluation of red blood cells, white blood cells, hemoglobin, and platelets to screen for anemia, infection, and blood disorders.",
      "fasting": {
        "hours": "Not required",
        "note": "Can be done at any time of day."
      },
      "specimen": {
        "type": "Venous whole blood (Whole Blood)",
        "tubeName": "Purple-top tube (EDTA)",
        "volume": "3 mL",
        "turnaround": "2–4 hours",
        "method": "Flow cytometry and electrical impedance (Automated Cell Counter)",
        "stability": "24 hours at 4°C"
      },
      "primaryParam": "Hemoglobin (Hb)",
      "ranges": [
        {
          "label": "Adult men"
        },
        {
          "label": "Adult women"
        },
        {
          "label": "Children (6–12 years)"
        }
      ],
      "subParams": [
        {
          "name": "White blood cells (WBC)",
          "note": "Marker of immune defense and infection"
        },
        {
          "name": "Platelets (PLT)",
          "note": "Primary role in blood clotting"
        },
        {
          "name": "Mean corpuscular volume (MCV)",
          "note": "Identifying the type of anemia (microcytic/macrocytic)"
        },
        {
          "name": "Hematocrit (Hct)",
          "note": "Percentage of blood volume occupied by red blood cells"
        }
      ],
      "interpretation": {
        "high": [
          "Dehydration and blood concentration (hemoconcentration)",
          "Tobacco use or living at high altitude",
          "Polycythemia vera or chronic lung disease"
        ],
        "low": [
          "Iron-deficiency anemia, vitamin B12 or folate deficiency",
          "Acute or chronic bleeding (gastrointestinal or heavy menstrual bleeding)",
          "Chronic kidney or inflammatory disease"
        ],
        "clinicalTip": "To determine the exact cause of anemia, concurrent assessment of MCV and a ferritin test is essential."
      },
      "prep": [
        {
          "title": "Fasting",
          "desc": "No fasting is required (unless done with a glucose/lipid test)."
        },
        {
          "title": "Water intake",
          "desc": "Drinking enough water helps make blood collection easier."
        },
        {
          "title": "Physical activity",
          "desc": "Avoid strenuous exercise for 2 hours before sample collection."
        }
      ],
      "clinicalUses": [
        "Annual baseline checkup and general health assessment",
        "Diagnosis and monitoring of various anemias and thalassemia",
        "Evaluation of bacterial and viral infections and allergic reactions",
        "Monitoring drug and chemotherapy effects on bone marrow"
      ],
      "chart": {
        "title": "Comparison of normal hemoglobin ranges (g/dL) by age group and sex",
        "subtitle": "Standard reference interval (lower to upper normal limit)",
        "labels": [
          "Adult men",
          "Adult women",
          "Pregnant women (second trimester)",
          "Children (6–12 years)"
        ]
      }
    },
    "fbs": {
      "nameFa": "Fasting Blood Glucose",
      "shortSummary": "Measures blood glucose after at least 8 hours of fasting to screen for and monitor diabetes and prediabetes.",
      "fasting": {
        "hours": "8–10 hours",
        "note": "Only plain water is allowed."
      },
      "specimen": {
        "type": "Serum or fluoride plasma",
        "tubeName": "Yellow-top (gel separator) / gray-top tube",
        "volume": "2 mL",
        "turnaround": "2–4 hours",
        "method": "Hexokinase enzymatic method (Hexokinase UV)",
        "stability": "Serum must be separated within 1 hour"
      },
      "primaryParam": "Fasting blood glucose (FBS)",
      "ranges": [
        {
          "label": "Fasting adults"
        },
        {
          "label": "Fasting children"
        }
      ],
      "interpretation": {
        "high": [
          "100–125: prediabetes stage (impaired fasting glucose)",
          "126 and above (on two occasions): diagnosis of diabetes mellitus",
          "Acute stress, corticosteroid use, or failure to fast"
        ],
        "low": [
          "High-dose insulin or glucose-lowering medications",
          "Prolonged fasting or strenuous exercise",
          "Liver disorders or adrenal insufficiency"
        ],
        "clinicalTip": "Fasting glucose reflects only a single point in time; HbA1c is the main complementary test for the 3-month picture."
      },
      "prep": [
        {
          "title": "8–10 hours of fasting",
          "desc": "Fasting for more than 12 hours can alter the result."
        },
        {
          "title": "Plain water only",
          "desc": "Tea, coffee, gum, and smoking are not allowed during the fasting period."
        },
        {
          "title": "Diabetes medications",
          "desc": "Take glucose-lowering medications after blood collection, as directed by your physician."
        }
      ],
      "clinicalUses": [
        "Initial screening for type 1 and type 2 diabetes and prediabetes",
        "Monitoring the effect of glucose-lowering medications and diet",
        "Evaluation of hypoglycemia symptoms (tremor, sweating, dizziness)"
      ],
      "chart": {
        "title": "Clinical classification of fasting blood glucose (ADA standard)",
        "subtitle": "Numerical range in mg/dL",
        "labels": [
          "Normal",
          "Prediabetes (borderline)",
          "Diabetes threshold"
        ]
      }
    },
    "hba1c": {
      "nameFa": "Glycated Hemoglobin (HbA1c)",
      "shortSummary": "Reflects average blood glucose control over the past 2–3 months, independent of fasting on the day of testing.",
      "fasting": {
        "hours": "Not required",
        "note": "Can be done at any time of day without fasting."
      },
      "specimen": {
        "type": "Venous whole blood (Whole Blood)",
        "tubeName": "Purple-top tube (EDTA)",
        "volume": "2 mL",
        "turnaround": "4–6 hours",
        "method": "High-performance liquid chromatography (HPLC / NGSP Certified)",
        "stability": "7 days at 2–8°C"
      },
      "primaryParam": "Hemoglobin A1c",
      "ranges": [
        {
          "label": "Adults (diagnostic)"
        },
        {
          "label": "Diabetes treatment target"
        }
      ],
      "interpretation": {
        "high": [
          "5.7–6.4%: prediabetes and high risk of developing diabetes",
          "6.5% and above: diagnosis of diabetes or inadequate glycemic control",
          "Severe iron-deficiency anemia (slight false elevation)"
        ],
        "low": [
          "Excellent glycemic control or recurrent hypoglycemic episodes",
          "Hemolytic anemia or recent bleeding (reduced red cell lifespan)",
          "Pregnancy or recent blood transfusion"
        ],
        "clinicalTip": "Each 1% increase in HbA1c corresponds to approximately a 29 mg/dL increase in estimated average glucose (eAG)."
      },
      "prep": [
        {
          "title": "No fasting required",
          "desc": "A meal before the test does not affect the result."
        },
        {
          "title": "History of anemia",
          "desc": "Inform your physician if you have thalassemia or severe anemia."
        }
      ],
      "clinicalUses": [
        "Diagnosis of diabetes and prediabetes",
        "Monitoring diabetes control every 3–6 months",
        "Risk assessment for vascular, kidney, and eye complications of diabetes"
      ],
      "chart": {
        "title": "Relationship between HbA1c (%) and estimated average glucose (eAG, mg/dL)",
        "subtitle": "Standard ADAG formula — each point represents the 24-hour average glucose",
        "datasetLabel": "Average blood glucose (mg/dL)"
      }
    },
    "tsh": {
      "nameFa": "Thyroid-Stimulating Hormone",
      "shortSummary": "The most sensitive first-line test for screening for hypothyroidism and hyperthyroidism.",
      "fasting": {
        "hours": "Not required",
        "note": "Preferably in the morning (7–10 AM) for consistency with circadian rhythm."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "4–6 hours",
        "method": "Electrochemiluminescence immunoassay (ECLIA)",
        "stability": "7 days refrigerated"
      },
      "primaryParam": "TSH hormone",
      "ranges": [
        {
          "label": "Adults"
        },
        {
          "label": "Pregnancy (first trimester)"
        }
      ],
      "interpretation": {
        "high": [
          "Primary hypothyroidism (most common cause: Hashimoto's thyroiditis)",
          "Inadequate levothyroxine dose in treated patients",
          "Subclinical hypothyroidism (elevated TSH with normal free T4)"
        ],
        "low": [
          "Hyperthyroidism (Graves' disease or toxic thyroid nodule)",
          "Excessive levothyroxine dose",
          "Early pregnancy (physiological effect of hCG)"
        ],
        "clinicalTip": "High-dose biotin (vitamin B7) supplementation can falsely interfere with TSH results; stop it 48 hours beforehand."
      },
      "prep": [
        {
          "title": "Preferred morning timing",
          "desc": "TSH levels are more accurate and comparable in the morning."
        },
        {
          "title": "Levothyroxine tablet",
          "desc": "On the day of testing, take your thyroid tablet after blood collection."
        },
        {
          "title": "Biotin supplement",
          "desc": "Stop hair/nail supplements containing biotin 48 hours before the test."
        }
      ],
      "clinicalUses": [
        "Evaluation of fatigue, weight change, hair loss, and palpitations",
        "Monitoring the levothyroxine dose 6–8 weeks after each dose change",
        "Essential screening before and during pregnancy"
      ],
      "chart": {
        "title": "Normal TSH range (mIU/L) in adults and pregnancy",
        "subtitle": "Physiological changes in treatment targets across trimesters",
        "labels": [
          "Non-pregnant adults",
          "Pregnancy, first trimester",
          "Pregnancy, second trimester",
          "Pregnancy, third trimester"
        ]
      }
    },
    "lipid": {
      "nameFa": "Lipid Panel (LDL / HDL / TG)",
      "shortSummary": "Measures total cholesterol, LDL ('bad') cholesterol, HDL ('good') cholesterol, and triglycerides to estimate cardiovascular risk.",
      "fasting": {
        "hours": "10–12 hours",
        "note": "Fasting is essential for an accurate triglyceride value."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "3 mL",
        "turnaround": "3–5 hours",
        "method": "Enzymatic colorimetric assay",
        "stability": "7 days at 2–8°C"
      },
      "primaryParam": "LDL ('bad') cholesterol (LDL-C)",
      "ranges": [
        {
          "label": "General population",
          "normalText": "< 100 mg/dL (desirable)"
        },
        {
          "label": "Patients with heart disease / diabetes",
          "normalText": "< 70 mg/dL (target)"
        }
      ],
      "subParams": [
        {
          "name": "Total cholesterol (Total)",
          "note": "Total blood cholesterol"
        },
        {
          "name": "Triglycerides (TG)",
          "note": "Strongly dependent on diet and fasting status"
        },
        {
          "name": "HDL ('good') cholesterol (HDL)",
          "range": "> 40 (men) / > 50 (women)",
          "note": "Protective for the coronary vasculature"
        },
        {
          "name": "Non-HDL cholesterol",
          "note": "Accurate marker of atherogenic particles"
        }
      ],
      "interpretation": {
        "high": [
          "Increased risk of atherosclerosis and coronary artery disease",
          "High-fat/high-carbohydrate diet, sedentary lifestyle, or genetic predisposition",
          "Hypothyroidism, uncontrolled diabetes, or fatty liver"
        ],
        "low": [
          "Low LDL is generally desirable and protective for the heart",
          "Markedly low HDL increases the risk of heart disease",
          "Malnutrition or hyperthyroidism (with very low cholesterol)"
        ],
        "clinicalTip": "In patients with a history of myocardial infarction or diabetes, the LDL target is much stricter (below 70 or 55)."
      },
      "prep": [
        {
          "title": "10–12 hours of fasting",
          "desc": "Keep the previous night's dinner light and low in fat."
        },
        {
          "title": "Avoid alcohol",
          "desc": "Do not drink alcohol for 48 hours before the test (it raises triglycerides)."
        },
        {
          "title": "Drinking water",
          "desc": "Drinking plain water is allowed and recommended."
        }
      ],
      "clinicalUses": [
        "10-year risk assessment for heart attack and stroke",
        "Monitoring the effectiveness of statin drugs (atorvastatin, rosuvastatin)",
        "Assessment alongside fatty liver, diabetes, and hypertension"
      ],
      "chart": {
        "title": "Comparison of desirable levels of lipid panel components (mg/dL)",
        "subtitle": "Healthy range for adults without heart disease",
        "labels": [
          "LDL-C (desirable)",
          "HDL-C (protective)",
          "Triglycerides (normal)",
          "Total cholesterol (normal)"
        ]
      }
    },
    "vitd": {
      "nameFa": "Vitamin D3 (25-Hydroxy)",
      "shortSummary": "The most accurate marker of body vitamin D stores, key to bone health, calcium absorption, and immune system function.",
      "fasting": {
        "hours": "Not required",
        "note": "No fasting required."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "6–12 hours",
        "method": "Chemiluminescence immunoassay (CLIA) or LC-MS/MS",
        "stability": "Protect from direct light; 7 days refrigerated"
      },
      "ranges": [
        {
          "label": "Adults and children"
        }
      ],
      "interpretation": {
        "high": [
          "Above 100 ng/mL: possible vitamin D toxicity from excessive supplement/ampoule use",
          "Elevated blood calcium (hypercalcemia) and risk of kidney stones"
        ],
        "low": [
          "Below 20 ng/mL: definite deficiency (Deficiency) — bone pain, fatigue, muscle weakness",
          "20–29 ng/mL: insufficient (Insufficiency)",
          "Low sun exposure, gastrointestinal malabsorption, or obesity"
        ],
        "clinicalTip": "A level of 30–50 ng/mL is ideal for most adults; self-administering a 50,000 dose without testing is not recommended."
      },
      "prep": [
        {
          "title": "No fasting",
          "desc": "Can be done at any time of day."
        },
        {
          "title": "Spacing from supplements",
          "desc": "It is best to be tested 24 hours after taking a high-dose tablet (50,000)."
        }
      ],
      "clinicalUses": [
        "Diagnosis of vitamin D deficiency and prevention of osteoporosis",
        "Evaluation of musculoskeletal pain, fatigue, and immune weakness",
        "Safety monitoring of therapeutic vitamin D supplement doses"
      ],
      "chart": {
        "title": "Spectrum of vitamin D status in blood (ng/mL)",
        "subtitle": "Endocrine Society clinical classification",
        "labels": [
          "Severe deficiency",
          "Insufficiency",
          "Optimal level",
          "High / toxicity risk"
        ]
      }
    },
    "ferritin": {
      "nameFa": "Ferritin (body iron stores)",
      "shortSummary": "The most sensitive measure of body iron stores and for early detection of iron-deficiency anemia before hemoglobin falls.",
      "fasting": {
        "hours": "Preferably fasting (if done with serum iron)",
        "note": "Alone, it does not require fasting."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "4–6 hours",
        "method": "Chemiluminescence immunoassay (CLIA)",
        "stability": "7 days at 2–8°C"
      },
      "primaryParam": "Serum ferritin",
      "ranges": [
        {
          "label": "Adult men"
        },
        {
          "label": "Adult women"
        }
      ],
      "interpretation": {
        "high": [
          "Active inflammation or infection (ferritin is an acute-phase protein)",
          "Liver disease, fatty liver, or hemochromatosis (iron overload)",
          "High iron supplement intake or frequent blood transfusions"
        ],
        "low": [
          "Depleted iron stores and iron-deficiency anemia (the most common cause of hair loss and fatigue)",
          "Chronic gastrointestinal bleeding or heavy menstrual bleeding",
          "Reduced iron absorption (celiac disease or gastric surgery)"
        ],
        "clinicalTip": "In the presence of inflammation (elevated CRP), ferritin can appear falsely normal or elevated even when the patient has iron deficiency."
      },
      "prep": [
        {
          "title": "Stop iron supplements",
          "desc": "If done together with serum iron, stop the iron tablet 24–48 hours beforehand."
        },
        {
          "title": "No acute infection",
          "desc": "A cold or fever can temporarily raise ferritin."
        }
      ],
      "clinicalUses": [
        "Confident diagnosis of iron deficiency even with a normal CBC",
        "Evaluation of causes of hair loss, chronic fatigue, and restless legs syndrome",
        "Diagnosis of iron overload disorders (hemochromatosis)"
      ],
      "chart": {
        "title": "Ferritin reference range (ng/mL) in men, women, and children",
        "subtitle": "Normal range of iron stores",
        "labels": [
          "Adult men",
          "Adult women",
          "Children (1–15 years)"
        ]
      }
    },
    "lft": {
      "nameFa": "Liver Enzymes (ALT / AST / ALP)",
      "shortSummary": "Assessment of liver cell and bile duct health to detect fatty liver, hepatitis, and drug side effects.",
      "fasting": {
        "hours": "8 hours (preferred)",
        "note": "Fasting is recommended for bilirubin accuracy and when performed with a lipid panel."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2.5 mL",
        "turnaround": "3–5 hours",
        "method": "Enzymatic photometric assay (IFCC Standard)",
        "stability": "3 days refrigerated (non-hemolyzed)"
      },
      "primaryParam": "ALT enzyme (SGPT)",
      "ranges": [
        {
          "label": "Adult men"
        },
        {
          "label": "Adult women"
        }
      ],
      "subParams": [
        {
          "note": "Present in the liver, heart, and muscles"
        },
        {
          "name": "Alkaline phosphatase (ALP)",
          "note": "Marker of the bile ducts and bone"
        },
        {
          "name": "Total bilirubin",
          "note": "Evaluation of jaundice (icterus)"
        },
        {
          "name": "Serum albumin",
          "note": "Liver's protein-synthesis capacity"
        }
      ],
      "interpretation": {
        "high": [
          "Non-alcoholic fatty liver disease (most common cause of mildly elevated ALT)",
          "Viral hepatitis (A, B, C) or alcohol use",
          "Drug side effects (pain relievers, statins, bodybuilding supplements)"
        ],
        "low": [
          "Low ALT and AST values are usually normal and harmless",
          "Severe vitamin B6 deficiency (in rare cases)"
        ],
        "clinicalTip": "Very strenuous muscular exercise can temporarily raise AST; ALT is more liver-specific."
      },
      "prep": [
        {
          "title": "8 hours of fasting",
          "desc": "To prevent serum turbidity and improve bilirubin accuracy."
        },
        {
          "title": "Avoid strenuous exercise",
          "desc": "Avoid intense bodybuilding workouts for 24 hours beforehand."
        },
        {
          "title": "Medication list",
          "desc": "Note any pain relievers or herbal supplements you take."
        }
      ],
      "clinicalUses": [
        "Screening and monitoring of fatty liver",
        "Liver safety monitoring during long-term medication use",
        "Identifying the cause of skin jaundice, itching, or right upper abdominal pain"
      ],
      "chart": {
        "title": "Normal range of the main liver enzymes (U/L)",
        "subtitle": "Standard adult range",
        "labels": [
          "ALT (men)",
          "ALT (women)",
          "AST (adults)",
          "ALP (adults)"
        ]
      }
    },
    "creat": {
      "nameFa": "Creatinine & Kidney Function (eGFR)",
      "shortSummary": "A key marker for assessing the kidneys' filtering capacity and early detection of acute or chronic kidney failure.",
      "fasting": {
        "hours": "Not required",
        "note": "Avoiding a large amount of red meat in the preceding meal is recommended."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "2–4 hours",
        "method": "Enzymatic or calibrated Jaffe method (IDMS-Traceable)",
        "stability": "7 days refrigerated"
      },
      "primaryParam": "Serum creatinine",
      "ranges": [
        {
          "label": "Adult men"
        },
        {
          "label": "Adult women"
        }
      ],
      "subParams": [
        {
          "name": "eGFR (filtration rate)",
          "note": "Most accurate measure of kidney function"
        },
        {
          "name": "Blood urea nitrogen (BUN)",
          "note": "Complements kidney and hydration assessment"
        }
      ],
      "interpretation": {
        "high": [
          "Reduced kidney function (chronic kidney disease or acute kidney injury)",
          "Severe dehydration or urinary tract obstruction (kidney stone)",
          "Bodybuilding creatine supplementation or anti-inflammatory drugs (NSAIDs)"
        ],
        "low": [
          "Reduced muscle mass (aging or severe thinness)",
          "Pregnancy (due to physiologically increased renal filtration)"
        ],
        "clinicalTip": "Creatinine should always be interpreted together with eGFR (calculated from age and sex)."
      },
      "prep": [
        {
          "title": "Avoid heavy protein intake",
          "desc": "Avoid large amounts of red meat and creatine supplements the night before."
        },
        {
          "title": "Hydration",
          "desc": "Drink enough water so dehydration does not elevate the result."
        }
      ],
      "clinicalUses": [
        "Kidney health checkup, especially in patients with diabetes and hypertension",
        "Assessment before CT or MRI contrast administration",
        "Dose adjustment of renally excreted drugs"
      ],
      "chart": {
        "title": "Stages of kidney function based on eGFR (mL/min)",
        "subtitle": "KDIGO standard for classifying kidney health",
        "labels": [
          "Normal (G1)",
          "Mild reduction (G2)",
          "Moderate (G3a)",
          "Moderate–severe (G3b)",
          "Severe (G4)",
          "Failure (G5)"
        ],
        "datasetLabel": "Average eGFR"
      }
    },
    "crp": {
      "nameFa": "C-Reactive Protein (Inflammation Marker)",
      "shortSummary": "A sensitive, rapid marker of acute inflammation and bacterial infection; the hs-CRP form is a marker of cardiovascular inflammatory risk.",
      "fasting": {
        "hours": "Not required",
        "note": "No fasting required."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "2–4 hours",
        "method": "Immunoturbidimetric assay",
        "stability": "7 days refrigerated"
      },
      "primaryParam": "Quantitative CRP",
      "ranges": [
        {
          "label": "Adults (general inflammation)"
        },
        {
          "label": "Cardiac risk (hs-CRP)",
          "normalText": "< 1.0 mg/L (low risk)"
        }
      ],
      "interpretation": {
        "high": [
          "Acute bacterial infections (usually a marked increase)",
          "Autoimmune and rheumatic diseases (rheumatoid arthritis, lupus)",
          "Tissue injury, recent surgery, or vascular inflammation"
        ],
        "low": [
          "A low value (< 1 mg/L) indicates the absence of systemic inflammation and is desirable"
        ],
        "clinicalTip": "CRP rises within 6 hours of inflammation onset and responds to treatment faster than ESR."
      },
      "prep": [
        {
          "title": "No fasting",
          "desc": "Sample collection is possible at any time of day."
        },
        {
          "title": "Avoid strenuous exercise",
          "desc": "For cardiac hs-CRP, avoid strenuous exercise for 24 hours beforehand."
        }
      ],
      "clinicalUses": [
        "Differential diagnosis and monitoring antibiotic response in infections",
        "Monitoring disease activity in inflammatory and rheumatic diseases",
        "Cardiovascular risk assessment (with hs-CRP testing)"
      ],
      "chart": {
        "title": "Interpretation of hs-CRP levels in cardiac risk assessment (mg/L)",
        "subtitle": "AHA / CDC guideline",
        "labels": [
          "Low cardiac risk",
          "Moderate risk",
          "High risk",
          "Acute inflammation/infection"
        ]
      }
    },
    "vitb12": {
      "nameFa": "Vitamin B12 (Cobalamin)",
      "shortSummary": "An essential vitamin for blood cell production, DNA synthesis, and nerve sheath health; deficiency causes anemia and tingling in the limbs.",
      "fasting": {
        "hours": "6 hours (preferred)",
        "note": "Short-term fasting is recommended but not mandatory."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "4–8 hours",
        "method": "Chemiluminescence immunoassay (CLIA)",
        "stability": "Protect from light; 48 hours refrigerated"
      },
      "primaryParam": "Vitamin B12",
      "ranges": [
        {
          "label": "Adults"
        }
      ],
      "interpretation": {
        "high": [
          "Recent supplement use or recent Neurobion / B12 injection",
          "Without supplements: liver or hematologic evaluation is needed"
        ],
        "low": [
          "Strict vegetarian (vegan) diet without supplementation",
          "Long-term metformin or stomach medications (omeprazole/pantoprazole)",
          "Gastrointestinal malabsorption (pernicious anemia, atrophic gastritis)"
        ],
        "clinicalTip": "Borderline values of 200–350 pg/mL in people with neurologic symptoms (numbness in hands and feet or memory loss) may require treatment."
      },
      "prep": [
        {
          "title": "Spacing from injections",
          "desc": "After a B12 injection, wait at least 2 weeks for a true assessment."
        },
        {
          "title": "Report medications",
          "desc": "Inform staff of metformin and stomach antacid use."
        }
      ],
      "clinicalUses": [
        "Evaluation of anemia with high MCV (megaloblastic)",
        "Evaluation of tingling and numbness in the limbs, fatigue, and memory decline",
        "Monitoring diabetic patients taking metformin"
      ],
      "chart": {
        "title": "Classification of serum vitamin B12 levels (pg/mL)",
        "subtitle": "Deficient, borderline, and normal ranges",
        "labels": [
          "Definite deficiency",
          "Borderline (gray) zone",
          "Normal and desirable"
        ]
      }
    },
    "esr": {
      "nameFa": "Erythrocyte Sedimentation Rate",
      "shortSummary": "A nonspecific test for detecting chronic inflammation, infections, and rheumatic diseases.",
      "fasting": {
        "hours": "Not required",
        "note": "No fasting required."
      },
      "specimen": {
        "type": "Venous whole blood",
        "tubeName": "Purple-top (EDTA) or black-top tube",
        "volume": "2 mL",
        "turnaround": "2–3 hours",
        "method": "Modified Westergren method",
        "stability": "4 hours at room temperature"
      },
      "primaryParam": "ESR (first hour)",
      "ranges": [
        {
          "label": "Men under 50"
        },
        {
          "label": "Women under 50"
        },
        {
          "label": "Adults over 50"
        }
      ],
      "interpretation": {
        "high": [
          "Inflammatory and autoimmune diseases (rheumatoid arthritis, temporal arteritis)",
          "Acute or chronic infections",
          "Severe anemia or pregnancy (non-inflammatory elevation)"
        ],
        "low": [
          "Values near zero are normal",
          "Polycythemia (high blood concentration)"
        ],
        "clinicalTip": "ESR rises physiologically with age and is usually interpreted alongside CRP."
      },
      "prep": [
        {
          "title": "No special preparation",
          "desc": "Can be done at any time of day."
        }
      ],
      "clinicalUses": [
        "Screening and follow-up of disease activity in rheumatic diseases",
        "Helps diagnose chronic bone and joint infections"
      ],
      "chart": {
        "title": "Maximum normal ESR by age and sex (mm/hr)",
        "subtitle": "Physiological increase of the upper limit with age",
        "labels": [
          "Men < 50 years",
          "Women < 50 years",
          "Men > 50 years",
          "Women > 50 years"
        ]
      }
    },
    "trop": {
      "nameFa": "High-Sensitivity Cardiac Troponin",
      "shortSummary": "The most specific emergency marker of heart muscle injury and for definitive diagnosis of acute myocardial infarction (MI).",
      "fasting": {
        "hours": "Not required (emergency)",
        "note": "Performed immediately in cases of chest pain."
      },
      "specimen": {
        "type": "Serum or heparinized plasma",
        "tubeName": "Yellow-top (gel separator) / green-top tube",
        "volume": "2 mL",
        "turnaround": "45–60 minutes (emergency)",
        "method": "High-sensitivity immunoassay (High-Sensitivity CLIA)",
        "stability": "24 hours refrigerated"
      },
      "ranges": [
        {
          "label": "Men"
        },
        {
          "label": "Women"
        }
      ],
      "interpretation": {
        "high": [
          "Acute myocardial infarction (heart attack) — requires emergency action",
          "Myocarditis (inflammation of the heart muscle) or acute heart failure",
          "Pulmonary embolism, sepsis, or advanced kidney failure"
        ],
        "low": [
          "A very low value (< 5 ng/L) with high pretest probability rules out acute cardiac injury"
        ],
        "clinicalTip": "In chest pain, repeat troponin testing after 1–3 hours is critical to assess a rising or stable pattern (delta change)."
      },
      "prep": [
        {
          "title": "Emergency test",
          "desc": "No fasting is needed; the time of chest pain onset is important."
        }
      ],
      "clinicalUses": [
        "Rapid diagnosis of myocardial infarction in the emergency department",
        "Assessment of myocardial injury in myocarditis and heart failure"
      ],
      "chart": {
        "title": "Classic curve of troponin rise after acute cardiac injury",
        "subtitle": "Relative changes in the early hours through days after a cardiac event",
        "datasetLabel": "Relative troponin level (ng/L)"
      }
    },
    "cortisol": {
      "nameFa": "Morning Cortisol (Stress Hormone)",
      "shortSummary": "Evaluation of adrenal gland function and the pituitary-adrenal axis in the early morning.",
      "fasting": {
        "hours": "Preferably fasting (8 AM)",
        "note": "The exact collection time (7–9 AM) is critical."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "4–8 hours",
        "method": "Electrochemiluminescence immunoassay (ECLIA)",
        "stability": "5 days refrigerated"
      },
      "primaryParam": "8 AM cortisol",
      "ranges": [
        {
          "label": "Morning (7–9 AM)"
        },
        {
          "label": "Evening (4–6 PM)"
        }
      ],
      "interpretation": {
        "high": [
          "Cushing syndrome (cortisol overproduction)",
          "Severe physical or emotional stress, sleeplessness the night before",
          "Corticosteroid drugs or estrogen tablets"
        ],
        "low": [
          "Adrenal gland insufficiency (Addison's disease)",
          "Abrupt withdrawal of corticosteroids after long-term use",
          "Pituitary insufficiency (hypopituitarism)"
        ],
        "clinicalTip": "Cortisol has a strong circadian rhythm; levels peak around 8 AM and are lowest at midnight."
      },
      "prep": [
        {
          "title": "Collection between 7 and 9 AM",
          "desc": "Arrive at the laboratory within 2 hours of waking."
        },
        {
          "title": "15 minutes of rest",
          "desc": "Sit and rest for 15 minutes before blood collection."
        },
        {
          "title": "Corticosteroid medications",
          "desc": "Inform the laboratory if you take prednisolone or dexamethasone."
        }
      ],
      "clinicalUses": [
        "Diagnosis of adrenal insufficiency (weakness, low blood pressure, skin darkening)",
        "Initial evaluation of Cushing syndrome (central weight gain, high blood pressure)"
      ],
      "chart": {
        "title": "Normal 24-hour circadian rhythm of cortisol secretion",
        "subtitle": "Morning peak and nighttime decline (µg/dL)",
        "labels": [
          "4 AM",
          "8 AM (peak)",
          "12 PM",
          "4 PM",
          "8 PM",
          "12 AM (trough)"
        ],
        "datasetLabel": "Mean serum cortisol (µg/dL)"
      }
    },
    "prolactin": {
      "nameFa": "Prolactin",
      "shortSummary": "A pituitary hormone involved in lactation and hormonal cycle regulation; elevated levels cause menstrual irregularities or infertility.",
      "fasting": {
        "hours": "Preferably fasting (2–3 hours after waking)",
        "note": "The time of waking is very important."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "4–6 hours",
        "method": "Electrochemiluminescence immunoassay (ECLIA)",
        "stability": "7 days refrigerated"
      },
      "primaryParam": "Serum prolactin",
      "ranges": [
        {
          "label": "Non-pregnant women"
        },
        {
          "label": "Adult men"
        }
      ],
      "interpretation": {
        "high": [
          "Pregnancy and breastfeeding (physiological elevation)",
          "Prolactinoma (benign pituitary adenoma) or hypothyroidism",
          "Stress, sleep deprivation, or certain psychiatric and gastric drugs (metoclopramide)"
        ],
        "low": [
          "Use of prolactin-lowering drugs (cabergoline)",
          "Severe pituitary insufficiency (rare)"
        ],
        "clinicalTip": "The most common cause of falsely elevated prolactin is sampling immediately after waking or stress during blood collection."
      },
      "prep": [
        {
          "title": "2–3 hours after waking",
          "desc": "Do not test immediately after waking (levels are elevated during sleep)."
        },
        {
          "title": "Rest and avoidance",
          "desc": "Get enough sleep the night before and avoid strenuous exercise and breast stimulation."
        }
      ],
      "clinicalUses": [
        "Evaluation of menstrual irregularity, abnormal milk discharge (galactorrhea), and infertility",
        "Evaluation of headache and pituitary disorders"
      ],
      "chart": {
        "title": "Normal prolactin range (ng/mL) by physiological state",
        "subtitle": "Differences among men, non-pregnant women, and pregnancy",
        "labels": [
          "Adult men",
          "Non-pregnant women",
          "Pregnancy (first trimester)",
          "Pregnancy (third trimester)"
        ]
      }
    },
    "rf": {
      "nameFa": "Rheumatoid Factor",
      "shortSummary": "An antibody associated with rheumatoid arthritis and some autoimmune joint diseases.",
      "fasting": {
        "hours": "Not required",
        "note": "Can be done at any time."
      },
      "specimen": {
        "type": "Serum",
        "tubeName": "Yellow-top tube (SST gel separator)",
        "volume": "2 mL",
        "turnaround": "4–6 hours",
        "method": "Quantitative turbidimetry or nephelometry",
        "stability": "7 days refrigerated"
      },
      "primaryParam": "Rheumatoid factor (RF)",
      "ranges": [
        {
          "label": "Adults",
          "normalText": "< 14 IU/mL (negative)"
        }
      ],
      "interpretation": {
        "high": [
          "Rheumatoid arthritis (positive in about 70–80% of patients)",
          "Sjögren's syndrome, lupus, or chronic viral infections (hepatitis C)",
          "Can be mildly positive in 5–10% of healthy older adults"
        ],
        "low": [
          "A negative result (< 14) lowers the likelihood of rheumatoid arthritis but does not rule it out alone"
        ],
        "clinicalTip": "Anti-CCP testing is more specific than RF for the diagnosis of rheumatoid arthritis."
      },
      "prep": [
        {
          "title": "No fasting required",
          "desc": "There is no need to stop pain-relief medications."
        }
      ],
      "clinicalUses": [
        "Evaluation of pain, swelling, and morning stiffness in the joints of the hands and feet",
        "Aids the differential diagnosis of rheumatic diseases"
      ],
      "chart": {
        "title": "Quantitative interpretation of rheumatoid factor titer (IU/mL)",
        "subtitle": "Negative, weakly positive, and strongly positive ranges",
        "labels": [
          "Negative (normal)",
          "Weakly positive / borderline",
          "Strongly positive (high clinical value)"
        ]
      }
    },
    "ua": {
      "nameFa": "Urinalysis",
      "shortSummary": "Physical, chemical, and microscopic examination of urine to detect urinary tract infection, kidney stones, diabetes, and kidney diseases.",
      "fasting": {
        "hours": "Not required",
        "note": "A first-morning sample has the best concentration."
      },
      "specimen": {
        "type": "Midstream urine (Midstream)",
        "tubeName": "Sterile urine container (screw cap)",
        "volume": "20–30 mL",
        "turnaround": "1–3 hours",
        "method": "Automated chemical dipstick + urine sediment microscopy",
        "stability": "Up to 2 hours at room temperature"
      },
      "primaryParam": "Urine acidity (pH)",
      "ranges": [
        {
          "label": "Adults and children",
          "normalText": "5.0–7.5 (usually ~6.0)"
        }
      ],
      "subParams": [
        {
          "name": "Specific gravity (SG)",
          "note": "Reflects concentration and hydration status"
        },
        {
          "name": "Protein and glucose",
          "range": "Negative",
          "note": "A positive result requires kidney/glucose evaluation"
        },
        {
          "name": "White blood cells (WBC)",
          "note": "Elevated levels indicate urinary tract infection"
        },
        {
          "name": "Red blood cells (RBC)",
          "note": "Kidney stones, infection, or inflammation"
        }
      ],
      "interpretation": {
        "high": [
          "Alkaline pH (> 7.5): urinary infection with certain bacteria or a plant-based diet",
          "Elevated WBC and positive nitrite: strong indicator of urinary tract infection (UTI)"
        ],
        "low": [
          "Very acidic pH (< 5.0): dehydration, high-protein diet, or risk of uric acid stones",
          "Very low specific gravity: high fluid intake or impaired renal concentrating ability"
        ],
        "clinicalTip": "Cleansing the area and collecting the midstream portion prevents false contamination with bacteria and epithelial cells."
      },
      "prep": [
        {
          "title": "Midstream method",
          "desc": "Discard the initial stream and collect the middle portion in a sterile container."
        },
        {
          "title": "Prompt delivery",
          "desc": "The sample should be delivered to the laboratory within 1–2 hours."
        },
        {
          "title": "Menstruation",
          "desc": "For women, it is best done 3 days after the end of menstruation."
        }
      ],
      "clinicalUses": [
        "Rapid diagnosis of urinary tract infection (burning, urinary frequency)",
        "Detection of blood, protein, and stone-forming crystals",
        "Baseline checkup of kidney and urinary tract health"
      ],
      "chart": {
        "title": "Normal range of key urine parameters",
        "subtitle": "Physical and microscopic parameters",
        "labels": [
          "Urine pH",
          "WBC (/HPF)",
          "RBC (/HPF)"
        ]
      }
    },
    "ptinr": {
      "nameFa": "Prothrombin Time & INR",
      "shortSummary": "Measures the extrinsic pathway of blood coagulation to monitor warfarin safely and for preoperative assessment.",
      "fasting": {
        "hours": "Not required",
        "note": "Keeping leafy green vegetable intake consistent is important for warfarin users."
      },
      "specimen": {
        "type": "Citrated plasma",
        "tubeName": "Blue-top tube (sodium citrate)",
        "volume": "2.7 mL (exactly to the fill line)",
        "turnaround": "1–3 hours",
        "method": "Optical/mechanical coagulometry",
        "stability": "24 hours at room temperature"
      },
      "primaryParam": "INR",
      "ranges": [
        {
          "label": "Healthy individuals (not on warfarin)"
        },
        {
          "label": "Warfarin therapeutic target (standard)"
        }
      ],
      "interpretation": {
        "high": [
          "Excessive blood thinning (increased bleeding risk at INR > 4.0)",
          "High warfarin dose or interaction with antibiotics",
          "Severe liver disease or vitamin K deficiency"
        ],
        "low": [
          "In warfarin users: inadequate drug effect and risk of blood clots",
          "Sudden intake of large amounts of vitamin K-rich vegetables (spinach, cabbage)"
        ],
        "clinicalTip": "In patients with a mechanical heart valve, the INR target range is usually 2.5–3.5, set by the cardiologist."
      },
      "prep": [
        {
          "title": "Consistent vitamin K intake",
          "desc": "While on warfarin, do not suddenly change your green vegetable intake."
        },
        {
          "title": "Report warfarin dose",
          "desc": "Tell the reception desk the exact dose you have taken over the past week."
        }
      ],
      "clinicalUses": [
        "Fine-tuning the dose of the anticoagulant warfarin",
        "Bleeding risk assessment before surgery",
        "Assessment of liver synthesis of coagulation factors"
      ],
      "chart": {
        "title": "INR target ranges in different clinical situations",
        "subtitle": "Difference between healthy individuals and anticoagulation treatment targets",
        "labels": [
          "Healthy individuals",
          "Warfarin (atrial fibrillation/DVT)",
          "Mechanical heart valve"
        ]
      }
    }
  },
  "meta": {
    "cbc": {
      "public": {
        "simpleDesc": "An overall picture of your blood cells; it shows whether you have anemia, whether your body is fighting an infection, and whether your platelets are sufficient for blood clotting.",
        "whenToSeeDoctor": "If hemoglobin is very low and you have symptoms such as shortness of breath, marked pallor, dizziness, or unexplained bruising, see a doctor promptly.",
        "lifestyleTip": "A balanced intake of iron sources (meat, lentils, spinach) together with vitamin C improves iron absorption."
      },
      "pro": {
        "interferences": "Partial clotting in the EDTA sample (falsely low PLT), severe lipemia (falsely high Hb), cold agglutinins (falsely high MCV).",
        "reflex": "With low Hb and MCV < 80: check ferritin, iron, TIBC, and hemoglobin electrophoresis; with low PLT: review a peripheral blood smear (PBS) to exclude pseudothrombocytopenia."
      }
    },
    "fbs": {
      "public": {
        "simpleDesc": "Measures your blood glucose after an overnight fast to see how well your body controls sugar and whether you are at risk for diabetes.",
        "whenToSeeDoctor": "A fasting glucose above 126 (or below 70 with tremor, sweating, and palpitations) requires medical evaluation.",
        "lifestyleTip": "A daily 30-minute walk and reducing sugary drinks directly help lower fasting glucose."
      },
      "pro": {
        "interferences": "Delayed separation of serum from cells causes glycolysis (a 5–7% decline per hour). Severe hemolysis and acute stress.",
        "reflex": "At values of 100–125: order HbA1c or a 2-hour OGTT; at > 126: repeat on a second occasion to confirm the diagnosis of diabetes (ADA Criteria)."
      }
    },
    "hba1c": {
      "public": {
        "simpleDesc": "Shows your average blood glucose over the past 2–3 months; unlike fasting glucose, it is not changed by a single meal the day before.",
        "whenToSeeDoctor": "A value above 6.5% indicates diabetes and 5.7–6.4% indicates prediabetes, requiring planning with a physician.",
        "lifestyleTip": "Lifestyle changes and a low-carbohydrate diet clearly show their effect on HbA1c within 3 months."
      },
      "pro": {
        "criticalLow": "None (monitor in recurrent hypoglycemia)",
        "criticalHigh": "> 10.0% (very poor control / risk of DKA)",
        "interferences": "Hemoglobinopathies (thalassemia, HbS), hemolytic anemia, recent bleeding, or blood transfusion (falsely shortened RBC lifespan).",
        "reflex": "With hemoglobinopathy interference or advanced CKD: substitute fructosamine or glycated albumin."
      }
    },
    "tsh": {
      "public": {
        "simpleDesc": "The most important test for assessing thyroid gland function; it shows whether your body's metabolism is slow (underactive) or fast (overactive).",
        "whenToSeeDoctor": "If you have an abnormal TSH along with severe fatigue, palpitations, hair loss, or sudden weight change, see a doctor.",
        "lifestyleTip": "If you take levothyroxine, take it in the morning on an empty stomach and at least 30 minutes before breakfast, and stop biotin supplements 48 hours before testing."
      },
      "pro": {
        "criticalLow": "< 0.05 mIU/L (risk of thyroid storm if symptomatic)",
        "criticalHigh": "> 50 mIU/L (risk of myxedema)",
        "interferences": "Biotin supplementation (high dose in streptavidin-based assays), heterophile antibodies, circadian rhythm, and acute non-thyroidal illness (NTI).",
        "reflex": "With elevated TSH: order free T4 and anti-TPO; with suppressed TSH: order free T4 and free T3, and TRAb if needed."
      }
    },
    "lipid": {
      "public": {
        "simpleDesc": "Checks blood lipids, including LDL ('bad') cholesterol, HDL ('good') cholesterol, and triglycerides, to assess blood vessel and heart health.",
        "whenToSeeDoctor": "Persistently high LDL or triglycerides (especially with a family history of heart disease) require medical consultation.",
        "lifestyleTip": "Reducing saturated fats and consuming olive oil, fish, and aerobic exercise help raise HDL and lower LDL."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "TG > 500 mg/dL (risk of acute pancreatitis) | LDL > 190 mg/dL",
        "interferences": "Non-fasting (falsely elevated TG and error in the Friedewald formula for LDL), hemolysis, and severe lipemia.",
        "reflex": "At TG > 400 mg/dL: use direct LDL instead of calculated LDL; at borderline cardiac risk: check ApoB and Lp(a)."
      }
    },
    "vitd": {
      "public": {
        "simpleDesc": "Shows your body's vitamin D stores, which are essential for bone strength, immune system function, and muscle vitality.",
        "whenToSeeDoctor": "Severe deficiency (below 20) or self-administered high doses (above 100) should be managed under medical supervision.",
        "lifestyleTip": "Mild sun exposure and taking vitamin D supplements with a meal containing healthy fat improve absorption."
      },
      "pro": {
        "criticalLow": "< 10 ng/mL (severe deficiency / risk of osteomalacia)",
        "criticalHigh": "> 150 ng/mL (vitamin D toxicity / hypercalcemia)",
        "interferences": "Cross-reactivity with 3-epi-25(OH)D3 in some immunoassays; LC-MS/MS is the gold standard.",
        "reflex": "At values < 15 or > 100: check serum calcium, phosphorus, PTH, and alkaline phosphatase concurrently."
      }
    },
    "ferritin": {
      "public": {
        "simpleDesc": "The most accurate marker of the body's 'iron store'; it reveals iron deficiency even before anemia appears on the CBC.",
        "whenToSeeDoctor": "Low ferritin with hair loss and severe fatigue, or very high ferritin (above 500), requires specialist follow-up.",
        "lifestyleTip": "Avoid drinking tea and coffee immediately after a meal or iron tablet (wait at least 1 hour)."
      },
      "pro": {
        "criticalLow": "< 10 ng/mL (complete depletion of iron stores)",
        "criticalHigh": "> 1000 ng/mL (hemochromatosis, severe inflammation, or malignancy)",
        "interferences": "Ferritin is an acute-phase protein; in inflammation, infection, or liver disease it can be falsely normal or elevated.",
        "reflex": "Concurrent CRP, iron, and TIBC (transferrin saturation percentage) testing to differentiate iron deficiency in the presence of inflammation."
      }
    },
    "lft": {
      "public": {
        "simpleDesc": "Assesses liver cell health by measuring liver enzymes (such as ALT and AST); useful for detecting fatty liver and drug side effects.",
        "whenToSeeDoctor": "A marked elevation of liver enzymes, especially with yellowing of the skin/eyes, dark urine, or right upper abdominal pain, requires prompt medical evaluation.",
        "lifestyleTip": "Gradual weight loss, avoiding alcohol, and avoiding self-medication with pain relievers are the best protection for the liver."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "ALT/AST > 500 U/L (acute hepatocellular injury / drug toxicity)",
        "interferences": "Hemolysis (falsely elevated AST due to release from RBCs), recent strenuous exercise, and muscle injury (elevated CK).",
        "reflex": "In a hepatocellular pattern: HBsAg, anti-HCV, liver ultrasound; in a cholestatic pattern (elevated ALP): order GGT and direct bilirubin."
      }
    },
    "creat": {
      "public": {
        "simpleDesc": "Shows how well your kidneys filter waste from the blood; one of the most important markers of kidney health.",
        "whenToSeeDoctor": "Elevated creatinine along with leg swelling, reduced urine output, or high blood pressure should be evaluated promptly by a physician.",
        "lifestyleTip": "Drinking enough water and avoiding excessive use of anti-inflammatory pain relievers (such as ibuprofen and diclofenac) protects the kidneys."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "> 5.0 mg/dL (acute or advanced kidney failure)",
        "interferences": "The Jaffe method is affected by ketones, cephalosporins, and elevated bilirubin (the enzymatic method is more accurate). Athletic creatine supplements.",
        "reflex": "Automatic eGFR calculation (CKD-EPI 2021 formula); at eGFR < 60: check urine albumin-to-creatinine ratio (uACR) and cystatin C."
      }
    },
    "crp": {
      "public": {
        "simpleDesc": "A sensitive marker of inflammation or infection in the body; an elevated level acts like a 'warning light' that inflammation is present somewhere in the body.",
        "whenToSeeDoctor": "Elevated CRP with fever, chest pain, shortness of breath, or joint swelling requires prompt medical examination.",
        "lifestyleTip": "Stress management, adequate sleep, and an anti-inflammatory diet (fish, vegetables, nuts) help reduce chronic inflammation."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "> 100 mg/L (severe bacterial infection, sepsis, or major trauma)",
        "interferences": "Severe lipemia in immunoturbidimetry; very high rheumatoid factor.",
        "reflex": "When sepsis is suspected: procalcitonin (PCT) and blood culture; for cardiac risk assessment: order hs-CRP in a non-inflammatory state."
      }
    },
    "vitb12": {
      "public": {
        "simpleDesc": "A key vitamin for nerve health, memory, and blood cell production; deficiency can cause tingling in the hands and feet, fatigue, and forgetfulness.",
        "whenToSeeDoctor": "If the value is below 200 and you have limb numbness/tingling or memory problems, injectable or oral treatment under medical supervision is necessary.",
        "lifestyleTip": "Vegetarians and long-term users of metformin or omeprazole should check their B12 level annually."
      },
      "pro": {
        "criticalLow": "< 150 pg/mL (definite deficiency / risk of neuropathy)",
        "criticalHigh": "> 1500 pg/mL (supplement use, or evaluate myeloproliferative disorders)",
        "interferences": "Recent B12 supplementation or high-dose biotin; anti-intrinsic factor antibody in some immunoassays.",
        "reflex": "In the borderline range of 200–350 pg/mL: measure methylmalonic acid (MMA) and homocysteine to confirm tissue deficiency."
      }
    },
    "esr": {
      "public": {
        "simpleDesc": "Measures the rate at which red blood cells settle in a test tube; this rate increases when chronic inflammation is present.",
        "whenToSeeDoctor": "An elevated ESR alone does not identify a specific disease and must be interpreted by a physician together with your symptoms.",
        "lifestyleTip": "During pregnancy, with advancing age, or with anemia, ESR may be slightly higher as a normal finding."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "> 100 mm/hr (temporal arteritis, multiple myeloma, deep infection)",
        "interferences": "Delay > 2 hours in performing the test, vibration or tilted pipette, severe anemia (falsely elevated), polycythemia and sickle cells (falsely decreased).",
        "reflex": "Concurrent CRP and CBC; with ESR > 100 and no obvious infection: serum protein electrophoresis (SPEP)."
      }
    },
    "trop": {
      "public": {
        "simpleDesc": "The most sensitive emergency test for detecting heart muscle injury (myocardial infarction); performed during chest pain.",
        "whenToSeeDoctor": "Chest pain or pressure, shortness of breath, or cold sweats is an emergency — call emergency services (115) without delay.",
        "lifestyleTip": "This test is usually repeated in the hospital in two rounds 1–3 hours apart for full confirmation."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "> 52 ng/L (or a significant serial delta change — ESC 0/1h algorithm)",
        "interferences": "Severe hemolysis (decrease or interference depending on the platform), macro-troponin, high biotin, and chronic kidney failure (stable baseline elevation).",
        "reflex": "Serial testing (0h / 1h / 3h) together with a 12-lead ECG to distinguish acute from chronic myocardial injury."
      }
    },
    "cortisol": {
      "public": {
        "simpleDesc": "Measures the 'stress and energy hormone' produced by the adrenal gland; its level is highest in the early morning and lowest at night.",
        "whenToSeeDoctor": "Unusual weight changes, resistant high blood pressure, severe muscle weakness, or abnormal skin darkening require evaluation by an endocrinologist.",
        "lifestyleTip": "The exact blood draw time (8 AM) and 15 minutes of rest before sampling strongly affect result accuracy."
      },
      "pro": {
        "criticalLow": "< 3 µg/dL at 8 AM (suspected adrenal insufficiency / Addisonian crisis)",
        "criticalHigh": "> 40 µg/dL (evaluation for Cushing syndrome or severe stress)",
        "interferences": "Corticosteroid use (prednisolone cross-reacts), estrogen tablets/pregnancy (increased CBG and total cortisol).",
        "reflex": "When insufficiency is suspected: ACTH (cosyntropin) stimulation test; when excess is suspected: 1 mg dexamethasone suppression test or midnight salivary cortisol."
      }
    },
    "prolactin": {
      "public": {
        "simpleDesc": "A hormone secreted by the pituitary gland that plays a central role in reproductive health, menstrual regularity, and lactation.",
        "whenToSeeDoctor": "Menstrual irregularity, abnormal breast discharge, headache, or visual disturbance with elevated prolactin should be evaluated by a physician.",
        "lifestyleTip": "Adequate sleep the night before, waking at least 2 hours before blood collection, and avoiding stress help prevent falsely elevated prolactin."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "> 200 ng/mL (high probability of prolactinoma)",
        "interferences": "Hook effect in very large tumors (requires serum dilution), presence of macroprolactin (asymptomatic false elevation), antipsychotic drugs and metoclopramide.",
        "reflex": "With asymptomatic elevated prolactin: PEG precipitation test to exclude macroprolactinemia; check TSH and beta-hCG."
      }
    },
    "rf": {
      "public": {
        "simpleDesc": "Detects a specific antibody in the blood that is typically elevated in rheumatoid arthritis.",
        "whenToSeeDoctor": "Pain and morning stiffness of the hand and foot joints (lasting more than 30 minutes), with or without a positive RF, require a rheumatology examination.",
        "lifestyleTip": "Mild RF positivity can occur in healthy people, especially older adults, and alone does not mean rheumatism."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "> 100 IU/mL (high titer — more severe prognosis in RA)",
        "interferences": "Cryoglobulins, severe lipemia, and chronic infections (such as hepatitis C, which can cause a false-positive RF).",
        "reflex": "Order anti-CCP concurrently (specificity > 95% for RA), along with ESR and CRP."
      }
    },
    "ua": {
      "public": {
        "simpleDesc": "A simple, painless urine test to detect urinary tract infection, kidney stones, protein or glucose loss, and overall hydration status.",
        "whenToSeeDoctor": "Burning on urination, urinary frequency, flank pain, fever, or red/brown urine discoloration should be evaluated promptly.",
        "lifestyleTip": "Discard the initial portion of urine and collect the 'midstream sample' in a sterile container to avoid contamination."
      },
      "pro": {
        "criticalLow": "None",
        "criticalHigh": "Ketones +++ with glucose +++ | macroscopic hematuria | severe bacteriuria",
        "interferences": "High vitamin C (false-negative glucose and blood), delay > 2 hours at room temperature (bacterial growth and cast breakdown), contamination with secretions.",
        "reflex": "If leukocyte esterase, nitrite, or WBC > 5/HPF is positive: perform urine culture (Urine Culture) and antibiotic susceptibility testing."
      }
    },
    "ptinr": {
      "public": {
        "simpleDesc": "Measures how fast blood clots; it is especially vital for people taking the blood thinner warfarin.",
        "whenToSeeDoctor": "An INR above 4 or unusual bleeding (gums, nose, extensive bruising, or blood in the urine) requires urgent contact with a physician.",
        "lifestyleTip": "If you take warfarin, keep your intake of leafy green vegetables (spinach, lettuce, cabbage) consistent."
      },
      "pro": {
        "criticalLow": "INR < 1.5 with a mechanical valve (risk of thrombosis)",
        "criticalHigh": "INR > 5.0 (high risk of spontaneous bleeding)",
        "interferences": "Underfilling the blue-top tube (disturbing the 9:1 blood-to-citrate ratio), hematocrit > 55%, hemolysis, and partial clotting.",
        "reflex": "With unexpected PT prolongation: perform a 1:1 mixing study to distinguish factor deficiency from an inhibitor, and check PTT."
      }
    }
  }
};
