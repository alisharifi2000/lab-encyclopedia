/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   Azmayeshnameh / MedLab Atlas — presentation metadata
   Derived views only. Clinical values remain in the v1 dataset files.
   ========================================================================== */

/* Tests can be indexed under more than one organ/system. */
const ORGAN_TEST_IDS = {
  blood: ['cbc', 'ferritin', 'esr'],
  heart: ['lipid', 'trop', 'crp'],
  metabolic: ['fbs', 'hba1c', 'lft', 'lipid'],
  hormone: ['tsh', 'cortisol', 'prolactin'],
  vitamins: ['vitd', 'vitb12'],
  immune: ['crp', 'rf', 'esr'],
  kidney: ['creat', 'ua'],
  clot: ['ptinr']
};

/* Specialist-domain taxonomy for the test library. Derived presentation only;
   tests may belong to more than one domain. Empty domains stay visible with a
   zero count instead of inventing tests that are not in the dataset. */
const SPECIALTY_CATEGORIES = [
  {
    id: 'biochemistry',
    name: 'بیوشیمی بالینی',
    en: 'Clinical Biochemistry',
    color: '#0B3A5B',
    tests: ['fbs', 'hba1c', 'lipid', 'lft', 'creat', 'vitd', 'vitb12', 'ferritin', 'ua']
  },
  {
    id: 'hematology',
    name: 'هماتولوژی',
    en: 'Hematology',
    color: '#B3261E',
    tests: ['cbc', 'ferritin', 'vitb12', 'esr']
  },
  {
    id: 'immunology',
    name: 'ایمونولوژی و سرولوژی',
    en: 'Immunology & Serology',
    color: '#315F8C',
    tests: ['crp', 'esr', 'rf']
  },
  {
    id: 'endocrinology',
    name: 'غدد درون‌ریز',
    en: 'Endocrinology',
    color: '#0B6E6D',
    tests: ['tsh', 'hba1c', 'cortisol', 'prolactin', 'fbs']
  },
  {
    id: 'cardiac',
    name: 'نشانگرهای قلبی',
    en: 'Cardiac Markers',
    color: '#B0245F',
    tests: ['trop', 'lipid', 'crp']
  },
  {
    id: 'urinalysis',
    name: 'ادرار و مایعات بدن',
    en: 'Urinalysis & Body Fluids',
    color: '#0E7C7B',
    tests: ['ua']
  },
  {
    id: 'coagulation',
    name: 'انعقاد',
    en: 'Coagulation',
    color: '#44525F',
    tests: ['ptinr']
  },
  {
    id: 'genetics',
    name: 'ژنتیک',
    en: 'Genetics',
    color: '#8A5A00',
    tests: []
  },
  {
    id: 'microbiology',
    name: 'میکروبیولوژی',
    en: 'Microbiology',
    color: '#44525F',
    tests: []
  }
];
const SPECIALTY_TEST_IDS = Object.fromEntries(
  SPECIALTY_CATEGORIES.map((specialty) => [specialty.id, specialty.tests])
);

/* Extra plain-language terms for search. */
const TEST_SEARCH_ALIASES = {
  cbc: 'خون شمارش سلول کم خونی پلاکت هموگلوبین گلبول سفید عفونت',
  fbs: 'قند قند خون ناشتا دیابت گلوکز fasting sugar',
  hba1c: 'قند سه ماهه هموگلوبین گلیکوزیله دیابت a1c',
  tsh: 'تیروئید تیرویید غده تیروئید هورمون محرک تیروئید',
  lipid: 'چربی چربی خون کلسترول ldl hdl تری گلیسیرید قلب',
  vitd: 'ویتامین دی ویتامین d استخوان کمبود ویتامین دی',
  ferritin: 'آهن ذخیره آهن فریتین کم خونی',
  lft: 'کبد آنزیم کبدی alt sgpt ast آلانین آسپارتات',
  creat: 'کلیه کراتینین عملکرد کلیه creat',
  crp: 'التهاب crp پروتئین واکنشی c عفونت',
  vitb12: 'ویتامین ب12 ویتامین ب دوازده b12 کم خونی عصبی',
  esr: 'التهاب رسوب گلبول قرمز sedimentation esr',
  trop: 'قلب تروپونین سکته قلبی درد قفسه سینه troponin',
  cortisol: 'کورتیزول استرس غده فوق کلیه صبح',
  prolactin: 'پرولاکتین شیر هورمون شیردهی prolactin',
  rf: 'روماتیسم فاکتور روماتوئید مفاصل rheumatoid',
  ua: 'ادرار آنالیز ادرار pH ادرار عفونت ادراری کلیه',
  ptinr: 'انعقاد وارفارین inr pt خونریزی لخته'
};

const PACKAGE_SEARCH_ALIASES = {
  'fatty-liver': 'کبد چرب کبدی آنزیم کبد چربی کبد',
  'routine-checkup': 'چکاپ روتین سالانه کامل بزرگسالان معاینه',
  'thyroid-hair-fatigue': 'تیروئید ریزش مو خستگی آهن ویتامین',
  'diabetes-metabolic': 'دیابت قند پیش دیابت متابولیک',
  'heart-vascular': 'قلب عروق چربی کلسترول سکته',
  'anemia-energy': 'کم خونی فقر آهن انرژی خستگی',
  'kidney-bp': 'کلیه فشار خون ادرار کراتینین',
  'women-wellness': 'بانوان زنان استخوان بارداری یائسگی',
  'inflammation-joints': 'التهاب مفاصل روماتیسم درد',
  'stress-hormones': 'استرس هورمون کورتیزول پرولاکتین'
};

/* Inline icon set, 24px grid, 1.7px stroke. No emoji. */
const CONDITION_ICONS = {
  'fasting-protocol': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10M8 3v4.5L4.8 18a2.4 2.4 0 0 0 2.2 3h10a2.4 2.4 0 0 0 2.2-3L16 7.5V3"/><path d="M7.2 14h9.6"/></svg>',
  'circadian-timing': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 1.5M5 4 3 6M19 4l2 2M12 2v1.5"/></svg>',
  'biotin-medications': '<svg class="organ-icon cond-health-icon" aria-hidden="true" focusable="false"><use href="#hi-pills"></use></svg>',
  'exercise-stress': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2.2-6 3.4 12 2.3-6H21"/></svg>',
  'urine-collection': '<svg class="organ-icon cond-health-icon" aria-hidden="true" focusable="false"><use href="#hi-bladder"></use></svg>',
  'diet-smoking-alcohol': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20c6.5 0 12-4.2 13.5-11.5C11 8.5 6 12 5 20Z"/><path d="M5 20c2.5-4 5.5-6.5 9.5-8.5"/></svg>',
  'hormone-cycle': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h2M14 14h2M8 17h2"/></svg>',
  'phlebotomy-integrity': '<svg class="organ-icon cond-health-icon" aria-hidden="true" focusable="false"><use href="#hi-test-tubes"></use></svg>'
};

/* Small, explicitly illustrative samples for the hero plate. */
const PLATE_SAMPLES = [
  { testId: 'hba1c', value: 5.4, rangeIdx: 0 },
  { testId: 'fbs', value: 92, rangeIdx: 0 },
  { testId: 'tsh', value: 2.1, rangeIdx: 0 },
  { testId: 'vitd', value: 42, rangeIdx: 0 }
];

const PLATE_NOTES = {
  hba1c: 'میانگین قند خون ۲ تا ۳ ماه گذشته را نشان می‌دهد.',
  fbs: 'قند خون پس از ناشتایی؛ شرایط نمونه‌گیری روی تفسیر اثر دارد.',
  tsh: 'مهم‌ترین آزمایش عملکرد تیروئید؛ ریتم شبانه‌روزی را در نظر بگیرید.',
  vitd: 'وضعیت ذخیرهٔ ویتامین D؛ بازهٔ مرجع بین آزمایشگاه‌ها متفاوت است.'
};

const ORGAN_SHORT_LABELS = {
  blood: 'خون و مغز استخوان',
  heart: 'قلب و عروق',
  metabolic: 'کبد و متابولیسم',
  hormone: 'تیروئید و هورمون',
  vitamins: 'ویتامین و استخوان',
  immune: 'ایمنی و التهاب',
  kidney: 'کلیه و ادرار',
  clot: 'انعقاد خون'
};

const SEARCH_GROUPS = {
  test: 'آزمایش‌ها',
  package: 'پکیج‌های چکاپ',
  condition: 'راهنمای آماده‌سازی'
};

const CATEGORY_EN = {
  hematology: 'Hematology',
  biochemistry: 'Biochemistry',
  cardiology: 'Cardiology',
  endocrinology: 'Endocrinology',
  vitamins: 'Vitamins',
  immunology: 'Immunology',
  urinalysis: 'Urinalysis',
  coagulation: 'Coagulation'
};

/* Curated chart/category palette, kept inside the paper + ink + teal + magenta system. */
const CATEGORY_PALETTE = {
  hematology: '#B3261E',
  biochemistry: '#0B3A5B',
  cardiology: '#B0245F',
  endocrinology: '#0B6E6D',
  vitamins: '#8A5A00',
  immunology: '#315F8C',
  urinalysis: '#0E7C7B',
  coagulation: '#44525F'
};

/* Clinical review switch. Only flip this after a qualified clinical/lab sign-off.
   No reviewer names, dates, or approvals are invented in the prototype. */
const CLINICAL_REVIEW_STATUS = 'unreviewed';
const CLINICAL_REVIEW_LABELS = {
  unreviewed: 'بازبینی بالینی: انجام نشده',
  reviewed: 'بازبینی بالینی: انجام شده'
};
const CLINICAL_SOURCE_LABEL = 'منبع: مجموعهٔ دادهٔ دانشنامه (نسخهٔ ۲.۰)';

function getClinicalReviewLabel() {
  return CLINICAL_REVIEW_LABELS[CLINICAL_REVIEW_STATUS] || CLINICAL_REVIEW_LABELS.unreviewed;
}

/* Health Icons (CC0 1.0) organ/lab set, filled 24px.
   Icons are used only in existing label/prep slots; the dot remains the fallback. */
const USE_ORGAN_ICONS = true;
const ORGAN_ICON_MAP = {
  blood: 'blood-cells',
  heart: 'heart-organ',
  metabolic: 'liver',
  hormone: 'thyroid',
  vitamins: 'bone',
  immune: 'spleen',
  kidney: 'kidneys',
  clot: 'blood-drop'
};
const CATEGORY_ICON_MAP = {
  hematology: 'blood-cells',
  biochemistry: 'liver',
  cardiology: 'heart-organ',
  endocrinology: 'thyroid',
  vitamins: 'bone',
  immunology: 'antibody',
  urinalysis: 'bladder',
  coagulation: 'blood-drop'
};
const HEALTH_ICON_IDS = new Set([
  'blood-cells', 'heart-organ', 'liver', 'thyroid', 'bone', 'spleen', 'kidneys',
  'blood-drop', 'antibody', 'bladder', 'lungs', 'stomach', 'pancreas', 'dna',
  'test-tubes', 'microscope', 'syringe', 'pills'
]);

/* Tests where a newer, guideline-recognised assay adds real clinical value.
   The badge is intentionally conservative; the tooltip explains why. */
const MODERN_METHODS = {
  trop: {
    tooltip: 'تروپونین I با حساسیت بالا (hs-TnI) نسل جدید سنجش تروپونین است؛ راهنماهای ESC برای ارزیابی سریع در بخش اورژانس از الگوریتم‌های ۰/۱ و ۰/۲ ساعته استفاده می‌کنند. تفسیر فقط توسط پزشک در بالین انجام می‌شود؛ درد قفسهٔ سینه نیاز به اقدام فوری دارد.'
  },
  crp: {
    tooltip: 'CRP با حساسیت بالا (hs-CRP) روش حساس‌تری برای سنجش التهاب خفیف و ارزیابی ریسک قلبی‌عروقی است؛ نتیجه به‌تنهایی تشخیصی نیست و باید در کنار سایر عوامل خطر تفسیر شود.'
  }
};
