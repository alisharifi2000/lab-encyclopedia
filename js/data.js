/* ==========================================================================
   MedLab Clinical Encyclopedia — Concise & Authoritative Persian Lab Dataset
   ========================================================================== */

const CATEGORIES = [
  {
    id: 'hematology',
    name: 'خون‌شناسی',
    en: 'Hematology',
    color: '#DC2626',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    id: 'biochemistry',
    name: 'بیوشیمی و متابولیک',
    en: 'Biochemistry',
    color: '#0057B8',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6M10 3v6.5L5.5 18A2 2 0 0 0 7.2 21h9.6a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>`
  },
  {
    id: 'cardiology',
    name: 'چربی خون و قلب',
    en: 'Cardiology & Lipids',
    color: '#E11D48',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h6.28"/></svg>`
  },
  {
    id: 'endocrinology',
    name: 'هورمون و غدد',
    en: 'Endocrinology',
    color: '#7C3AED',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`
  },
  {
    id: 'vitamins',
    name: 'ویتامین و ریزمغذی',
    en: 'Vitamins',
    color: '#D97706',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
  },
  {
    id: 'immunology',
    name: 'ایمونولوژی و التهاب',
    en: 'Immunology',
    color: '#0D9488',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
  },
  {
    id: 'urinalysis',
    name: 'ادرار و مایعات بدن',
    en: 'Urinalysis',
    color: '#0284C7',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3h8l1 5H7l1-5z"/><path d="M7 8v10a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V8"/></svg>`
  },
  {
    id: 'coagulation',
    name: 'انعقاد خون',
    en: 'Coagulation',
    color: '#4F46E5',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`
  }
];

const TUBE_GUIDE = [
  {
    order: 'ترتیب ۱ (انعقاد)',
    name: 'لوله درب آبی (سیترات سدیم)',
    hex: '#38BDF8',
    additive: 'ضدانعقاد سیترات سدیم ۳.۲٪',
    uses: 'تست‌های انعقادی شامل PT، INR، PTT و D-Dimer. باید دقیقاً تا خط نشانه پر شود.'
  },
  {
    order: 'ترتیب ۲ (سرم)',
    name: 'لوله درب زرد یا قرمز (لخته / ژل‌دار)',
    hex: '#FACC15',
    additive: 'فعال‌کننده لخته + ژل جداکننده سرم (SST)',
    uses: 'بیوشیمی (قند، چربی، کبد، کلیه)، هورمون‌ها (TSH، کورتیزول)، ویتامین‌ها و سرولوژی.'
  },
  {
    order: 'ترتیب ۳ (خون کامل)',
    name: 'لوله درب بنفش (EDTA)',
    hex: '#A855F7',
    additive: 'ضدانعقاد K2-EDTA',
    uses: 'شمارش کامل خون (CBC)، هموگلوبین HbA1c، گروه خونی و ESR.'
  },
  {
    order: 'ترتیب ۴ (قند)',
    name: 'لوله درب خاکستری (فلوراید/اگزالات)',
    hex: '#94A3B8',
    additive: 'مهارکننده گلیکولیز (فلوراید سدیم)',
    uses: 'اندازه‌گیری دقیق گلوکز در صورت تأخیر در سانتریفیوژ و لاکتات.'
  },
  {
    order: 'ظرف اختصاصی',
    name: 'ظرف استریل ادرار (درب پیچ‌دار)',
    hex: '#22D3EE',
    additive: 'بدون افزودنی (استریل)',
    uses: 'آزمایش کامل ادرار (U/A) و کشت ادرار (U/C) از نمونه میان‌جریان (Midstream).'
  }
];

const LAB_TESTS = [
  {
    id: 'cbc',
    code: 'MCL-101',
    abbr: 'CBC',
    nameFa: 'شمارش کامل سلول‌های خونی',
    nameEn: 'Complete Blood Count (Hemoglobin / WBC / PLT)',
    category: 'hematology',
    popular: true,
    urgent: true,
    shortSummary: 'ارزیابی جامع گلبول‌های قرمز، گلبول‌های سفید، هموگلوبین و پلاکت‌ها برای غربالگری کم‌خونی، عفونت و اختلالات خونی.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'در هر ساعت از روز قابل انجام است.' },
    specimen: {
      type: 'خون کامل وریدی (Whole Blood)',
      tubeName: 'لوله درب بنفش (EDTA)',
      tubeHex: '#A855F7',
      volume: '۳ میلی‌لیتر',
      turnaround: '۲ تا ۴ ساعت',
      tatHours: 3,
      method: 'فلوسیتومتری و امپدانس الکتریکی (Automated Cell Counter)',
      stability: '۲۴ ساعت در دمای ۴ درجه'
    },
    unit: 'g/dL',
    primaryParam: 'هموگلوبین (Hb)',
    ranges: [
      { label: 'مردان بالغ', min: 7, max: 21, normalLow: 13.5, normalHigh: 17.5, borderlineHigh: 18.5, normalText: '13.5 – 17.5 g/dL' },
      { label: 'زنان بالغ', min: 7, max: 20, normalLow: 12.0, normalHigh: 15.5, borderlineHigh: 16.5, normalText: '12.0 – 15.5 g/dL' },
      { label: 'کودکان (۶-۱۲ سال)', min: 7, max: 18, normalLow: 11.5, normalHigh: 15.0, borderlineHigh: 16.0, normalText: '11.5 – 15.0 g/dL' }
    ],
    subParams: [
      { name: 'گلبول سفید (WBC)', range: '4.0 – 10.5 ×10³/µL', note: 'شاخص دفاع ایمنی و عفونت' },
      { name: 'پلاکت (PLT)', range: '150 – 450 ×10³/µL', note: 'نقش اصلی در انعقاد خون' },
      { name: 'حجم متوسط گلبول (MCV)', range: '80 – 100 fL', note: 'تشخیص نوع کم‌خونی (میکرو/ماکرو)' },
      { name: 'هماتوکریت (Hct)', range: '36 – 50 %', note: 'درصد حجمی گلبول‌های قرمز' }
    ],
    interpretation: {
      high: [
        'کم‌آبی بدن (دهیدراتاسیون) و غلظت خون',
        'مصرف دخانیات یا زندگی در ارتفاعات بالا',
        'پلی‌سیتمی ورا یا بیماری‌های مزمن ریوی'
      ],
      low: [
        'کم‌خونی فقر آهن، کمبود ویتامین B12 یا فولات',
        'خون‌ریزی حاد یا مزمن (گوارشی یا قاعدگی شدید)',
        'بیماری‌های مزمن کلیوی یا التهابی'
      ],
      clinicalTip: 'برای تشخیص علت دقیق کم‌خونی، بررسی همزمان شاخص MCV و آزمایش فریتین (Ferritin) ضروری است.'
    },
    prep: [
      { icon: '🍽️', title: 'ناشتایی', desc: 'نیاز به ناشتایی نیست (مگر همراه آزمایش قند/چربی).' },
      { icon: '💧', title: 'مصرف آب', desc: 'نوشیدن آب کافی به خون‌گیری راحت‌تر کمک می‌کند.' },
      { icon: '🏃', title: 'فعالیت بدنی', desc: 'از ورزش شدید ۲ ساعت قبل از نمونه‌گیری خودداری کنید.' }
    ],
    clinicalUses: [
      'چکاپ پایه سالانه و بررسی وضعیت عمومی سلامت',
      'تشخیص و پایش انواع کم‌خونی و تالاسمی',
      'بررسی عفونت‌های باکتریایی، ویروسی و واکنش‌های آلرژیک',
      'پایش عوارض داروها و شیمی‌درمانی روی مغز استخوان'
    ],
    chart: {
      type: 'range',
      title: 'مقایسه محدوده نرمال هموگلوبین (g/dL) بر اساس گروه سنی و جنس',
      subtitle: 'بازه استاندارد مرجع (حداقل تا حداکثر نرمال)',
      labels: ['مردان بالغ', 'زنان بالغ', 'زنان باردار (سه‌ماهه ۲)', 'کودکان (۶-۱۲ سال)'],
      ranges: [[13.5, 17.5], [12.0, 15.5], [10.5, 14.0], [11.5, 15.0]],
      unit: 'g/dL',
      color: '#DC2626'
    },
    related: ['ferritin', 'vitb12', 'esr'],
    references: [
      'Mayo Clinic Laboratories — Complete Blood Cell Count (CBC) Catalog ID: CBC',
      'CLSI H20-A2: Reference Leukocyte (WBC) Differential Count and Evaluation',
      'Hoffbrand’s Essential Haematology, 8th Edition'
    ]
  },
  {
    id: 'fbs',
    code: 'MCL-201',
    abbr: 'FBS',
    nameFa: 'قند خون ناشتا',
    nameEn: 'Fasting Blood Glucose',
    category: 'biochemistry',
    popular: true,
    urgent: true,
    shortSummary: 'اندازه‌گیری سطح گلوکز خون پس از حداقل ۸ ساعت ناشتایی جهت غربالگری و پایش دیابت و پیش‌دیابت.',
    fasting: { required: true, hours: '۸ تا ۱۰ ساعت', note: 'فقط نوشیدن آب ساده مجاز است.' },
    specimen: {
      type: 'سرم یا پلاسمای فلوراید',
      tubeName: 'لوله درب زرد (ژل‌دار) / خاکستری',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۲ تا ۴ ساعت',
      tatHours: 3,
      method: 'آنزیمی هگزوکیناز (Hexokinase UV)',
      stability: 'جداکردن سرم طی ۱ ساعت ضروری است'
    },
    unit: 'mg/dL',
    primaryParam: 'قند خون ناشتا (FBS)',
    ranges: [
      { label: 'بزرگسالان ناشتا', min: 50, max: 200, normalLow: 70, normalHigh: 99, borderlineHigh: 125, normalText: '70 – 99 mg/dL' },
      { label: 'کودکان ناشتا', min: 50, max: 180, normalLow: 65, normalHigh: 99, borderlineHigh: 125, normalText: '65 – 99 mg/dL' }
    ],
    interpretation: {
      high: [
        '۱۰۰ تا ۱۲۵: مرحله پیش‌دیابت (اختلال قند ناشتا)',
        '۱۲۶ و بالاتر (در دو نوبت): تشخیص دیابت ملیتوس',
        'استرس حاد، مصرف کورتون یا رعایت نکردن ناشتایی'
      ],
      low: [
        'مصرف دوز بالای انسولین یا داروهای کاهنده قند',
        'ناشتایی بسیار طولانی یا فعالیت ورزشی سنگین',
        'اختلالات کبدی یا کم‌کاری غده فوق‌کلیه'
      ],
      clinicalTip: 'قند ناشتا تنها وضعیت لحظه‌ای را نشان می‌دهد؛ برای تصویر ۳ ماهه، آزمایش HbA1c مکمل اصلی است.'
    },
    prep: [
      { icon: '⏳', title: 'ناشتایی ۸ تا ۱۰ ساعته', desc: 'بیش از ۱۲ ساعت ناشتایی می‌تواند نتیجه را تغییر دهد.' },
      { icon: '💧', title: 'فقط آب ساده', desc: 'چای، قهوه، آدامس و سیگار در زمان ناشتایی ممنوع است.' },
      { icon: '💊', title: 'داروهای دیابت', desc: 'داروهای قند را پس از خون‌گیری طبق نظر پزشک مصرف کنید.' }
    ],
    clinicalUses: [
      'غربالگری اولیه دیابت نوع ۱ و ۲ و پیش‌دیابت',
      'پایش اثر داروهای کاهنده قند خون و رژیم غذایی',
      'بررسی علائم افت قند خون (لرزش، تعریق، سرگیجه)'
    ],
    chart: {
      type: 'range',
      title: 'دسته‌بندی بالینی قند خون ناشتا (استاندارد ADA)',
      subtitle: 'بازه عددی بر حسب mg/dL',
      labels: ['نرمال', 'پیش‌دیابت (مرزی)', 'آستانه دیابت'],
      ranges: [[70, 99], [100, 125], [126, 200]],
      unit: 'mg/dL',
      color: '#0057B8'
    },
    related: ['hba1c', 'lipid', 'creat'],
    references: [
      'American Diabetes Association (ADA) — Standards of Care in Diabetes 2025',
      'Mayo Clinic Laboratories — Glucose, Fasting Serum (GLUC)'
    ]
  },
  {
    id: 'hba1c',
    code: 'MCL-202',
    abbr: 'HbA1c',
    nameFa: 'هموگلوبین گلیکوزیله (قند ۳ ماهه)',
    nameEn: 'Hemoglobin A1c (Glycated Hemoglobin)',
    category: 'biochemistry',
    popular: true,
    urgent: false,
    shortSummary: 'نشان‌دهنده میانگین کنترل قند خون طی ۲ تا ۳ ماه گذشته بدون وابستگی به ناشتایی روز آزمایش.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'در هر زمان از روز بدون ناشتایی قابل انجام است.' },
    specimen: {
      type: 'خون کامل وریدی (Whole Blood)',
      tubeName: 'لوله درب بنفش (EDTA)',
      tubeHex: '#A855F7',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۶ ساعت',
      tatHours: 5,
      method: 'کروماتوگرافی مایع با کارایی بالا (HPLC / NGSP Certified)',
      stability: '۷ روز در دمای ۲ تا ۸ درجه'
    },
    unit: '%',
    primaryParam: 'هموگلوبین A1c',
    ranges: [
      { label: 'بزرگسالان (تشخیصی)', min: 3.5, max: 12, normalLow: 4.0, normalHigh: 5.6, borderlineHigh: 6.4, normalText: '4.0 – 5.6 %' },
      { label: 'هدف درمانی دیابت', min: 3.5, max: 12, normalLow: 4.5, normalHigh: 7.0, borderlineHigh: 8.0, normalText: '< 7.0 %' }
    ],
    interpretation: {
      high: [
        '۵.۷ تا ۶.۴٪: پیش‌دیابت و ریسک بالای ابتلا به دیابت',
        '۶.۵٪ و بالاتر: تشخیص دیابت یا کنترل ناکافی قند خون',
        'کم‌خونی فقر آهن شدید (افزایش کاذب مختصر)'
      ],
      low: [
        'کنترل عالی قند یا حملات مکرر افت قند خون',
        'کم‌خونی همولیتیک یا خون‌ریزی اخیر (کاهش طول عمر گلبول قرمز)',
        'بارداری یا دریافت اخیر خون'
      ],
      clinicalTip: 'هر ۱٪ افزایش در HbA1c تقریباً معادل ۲۹ mg/dL افزایش در میانگین قند خون شبانه‌روزی (eAG) است.'
    },
    prep: [
      { icon: '✅', title: 'بدون نیاز به ناشتایی', desc: 'وعده غذایی قبل از آزمایش تاثیری بر نتیجه ندارد.' },
      { icon: '🩸', title: 'سابقه کم‌خونی', desc: 'در صورت تالاسمی یا کم‌خونی شدید به پزشک اطلاع دهید.' }
    ],
    clinicalUses: [
      'تشخیص قطعی دیابت و پیش‌دیابت',
      'پایش هر ۳ تا ۶ ماهه کیفیت کنترل دیابت',
      'ارزیابی ریسک عوارض عروقی، کلیوی و چشمی دیابت'
    ],
    chart: {
      type: 'curve',
      title: 'رابطه HbA1c (%) با میانگین قند خون تخمینی (eAG - mg/dL)',
      subtitle: 'فرمول استاندارد ADAG — هر نقطه نشان‌دهنده میانگین قند ۲۴ ساعته است',
      labels: ['5%', '5.5%', '6%', '6.5%', '7%', '8%', '9%', '10%'],
      values: [97, 111, 126, 140, 154, 183, 212, 240],
      datasetLabel: 'میانگین قند خون (mg/dL)',
      color: '#0057B8'
    },
    related: ['fbs', 'lipid', 'creat'],
    references: [
      'NGSP & ADA Clinical Practice Recommendations for HbA1c',
      'Mayo Clinic Laboratories — Hemoglobin A1c, Blood (HBA1C)'
    ]
  },
  {
    id: 'tsh',
    code: 'MCL-401',
    abbr: 'TSH',
    nameFa: 'هورمون محرک تیروئید',
    nameEn: 'Thyroid-Stimulating Hormone (3rd Generation)',
    category: 'endocrinology',
    popular: true,
    urgent: false,
    shortSummary: 'حساس‌ترین آزمایش خط اول برای غربالگری کم‌کاری و پرکاری غده تیروئید.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'ترجیحاً صبح (۷ تا ۱۰) برای ثبات ریتم شبانه‌روزی.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۶ ساعت',
      tatHours: 5,
      method: 'الکتروکمی‌لومینسانس (ECLIA)',
      stability: '۷ روز در یخچال'
    },
    unit: 'mIU/L',
    primaryParam: 'هورمون TSH',
    ranges: [
      { label: 'بزرگسالان', min: 0, max: 12, normalLow: 0.4, normalHigh: 4.2, borderlineHigh: 6.0, normalText: '0.4 – 4.2 mIU/L' },
      { label: 'بارداری (سه‌ماهه اول)', min: 0, max: 8, normalLow: 0.1, normalHigh: 2.5, borderlineHigh: 4.0, normalText: '0.1 – 2.5 mIU/L' }
    ],
    interpretation: {
      high: [
        'کم‌کاری اولیه تیروئید (شایع‌ترین علت: تیروئیدیت هاشیموتو)',
        'دوز ناکافی قرص لووتیروکسین در بیماران تحت درمان',
        'کم‌کاری تحت‌بالینی تیروئید (TSH بالا با Free T4 نرمال)'
      ],
      low: [
        'پرکاری تیروئید (بیماری گریوز یا ندول سمی تیروئید)',
        'مصرف دوز بیش از حد داروی لووتیروکسین',
        'اوایل بارداری (اثر طبیعی هورمون hCG)'
      ],
      clinicalTip: 'مصرف مکمل بیوتین (ویتامین B7) در دوزهای بالا می‌تواند نتیجه TSH را به صورت کاذب مختل کند؛ ۴۸ ساعت قبل قطع شود.'
    },
    prep: [
      { icon: '🌅', title: 'زمان ترجیحی صبح', desc: 'سطح TSH در صبح دقیق‌تر و قابل مقایسه‌تر است.' },
      { icon: '💊', title: 'قرص لووتیروکسین', desc: 'در روز آزمایش، قرص تیروئید را پس از خون‌گیری مصرف کنید.' },
      { icon: '🧴', title: 'مکمل بیوتین', desc: '۴۸ ساعت قبل از آزمایش، مکمل‌های مو/ناخن حاوی بیوتین را قطع کنید.' }
    ],
    clinicalUses: [
      'بررسی علائم خستگی، تغییر وزن، ریزش مو و تپش قلب',
      'پایش دوز داروی لووتیروکسین هر ۶ تا ۸ هفته پس از تغییر دوز',
      'غربالگری ضروری پیش از بارداری و در دوران بارداری'
    ],
    chart: {
      type: 'range',
      title: 'محدوده نرمال TSH (mIU/L) در بزرگسالان و بارداری',
      subtitle: 'تغییرات فیزیولوژیک هدف درمانی در سه‌ماهه‌های بارداری',
      labels: ['بزرگسالان غیرباردار', 'بارداری سه‌ماهه ۱', 'بارداری سه‌ماهه ۲', 'بارداری سه‌ماهه ۳'],
      ranges: [[0.4, 4.2], [0.1, 2.5], [0.2, 3.0], [0.3, 3.0]],
      unit: 'mIU/L',
      color: '#7C3AED'
    },
    related: ['ferritin', 'vitd', 'prolactin'],
    references: [
      'American Thyroid Association (ATA) Guidelines for Thyroid Function Testing',
      'Mayo Clinic Laboratories — Thyrotropin (TSH), Serum (TSH)'
    ]
  },
  {
    id: 'lipid',
    code: 'MCL-301',
    abbr: 'Lipid',
    nameFa: 'پروفایل چربی خون (LDL / HDL / TG)',
    nameEn: 'Lipid Panel (Cholesterol, LDL-C, HDL-C, Triglycerides)',
    category: 'cardiology',
    popular: true,
    urgent: false,
    shortSummary: 'سنجش کلسترول تام، کلسترول بد (LDL)، کلسترول خوب (HDL) و تری‌گلیسیرید برای برآورد ریسک قلبی‌عروقی.',
    fasting: { required: true, hours: '۱۰ تا ۱۲ ساعت', note: 'ناشتایی برای دقت عدد تری‌گلیسیرید ضروری است.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۳ میلی‌لیتر',
      turnaround: '۳ تا ۵ ساعت',
      tatHours: 4,
      method: 'رنگ‌سنجی آنزیمی (Enzymatic Colorimetric)',
      stability: '۷ روز در ۲ تا ۸ درجه'
    },
    unit: 'mg/dL',
    primaryParam: 'کلسترول بد (LDL-C)',
    ranges: [
      { label: 'جمعیت عمومی', min: 30, max: 240, normalLow: 40, normalHigh: 100, borderlineHigh: 129, normalText: '< 100 mg/dL (مطلوب)' },
      { label: 'بیماران قلبی / دیابت', min: 30, max: 200, normalLow: 30, normalHigh: 70, borderlineHigh: 100, normalText: '< 70 mg/dL (هدف)' }
    ],
    subParams: [
      { name: 'کلسترول تام (Total)', range: '< 200 mg/dL', note: 'مجموع کلسترول خون' },
      { name: 'تری‌گلیسیرید (TG)', range: '< 150 mg/dL', note: 'به‌شدت وابسته به رژیم و ناشتایی' },
      { name: 'کلسترول خوب (HDL)', range: '> 40 (مرد) / > 50 (زن)', note: 'محافظت‌کننده عروق قلب' },
      { name: 'کلسترول غیر-HDL', range: '< 130 mg/dL', note: 'شاخص دقیق ذرات آتروژنیک' }
    ],
    interpretation: {
      high: [
        'افزایش خطر تصلب شرایین (آترواسکلروز) و بیماری عروق کرونر',
        'رژیم غذایی پرچرب/پرکربوهیدرات، کم‌تحرکی یا زمینه ژنتیکی',
        'کم‌کاری تیروئید، دیابت کنترل‌نشده یا کبد چرب'
      ],
      low: [
        'LDL پایین معمولاً مطلوب و محافظ قلب است',
        'کاهش شدید HDL ریسک بیماری قلبی را بالا می‌برد',
        'سوءتغذیه یا پرکاری تیروئید (در کلسترول خیلی پایین)'
      ],
      clinicalTip: 'در بیماران با سابقه سکته قلبی یا دیابت، هدف LDL بسیار سخت‌گیرانه‌تر (زیر ۷۰ یا ۵۵) تعیین می‌شود.'
    },
    prep: [
      { icon: '⏳', title: 'ناشتایی ۱۰ تا ۱۲ ساعته', desc: 'شام شب قبل سبک و کم‌چرب باشد.' },
      { icon: '🚫', title: 'پرهیز از الکل', desc: 'تا ۴۸ ساعت قبل از آزمایش الکل مصرف نشود (تری‌گلیسیرید را بالا می‌برد).' },
      { icon: '💧', title: 'نوشیدن آب', desc: 'نوشیدن آب ساده بلامانع و توصیه‌شده است.' }
    ],
    clinicalUses: [
      'ارزیابی ریسک ۱۰ ساله سکته قلبی و مغزی',
      'پایش اثربخشی داروهای استاتین (آتورواستاتین، روزوواستاتین)',
      'بررسی همراهی با کبد چرب، دیابت و فشار خون'
    ],
    chart: {
      type: 'range',
      title: 'مقایسه سطوح مطلوب اجزای پروفایل چربی (mg/dL)',
      subtitle: 'بازه سالم برای بزرگسالان بدون بیماری قلبی',
      labels: ['LDL-C (مطلوب)', 'HDL-C (محافظ)', 'تری‌گلیسیرید (نرمال)', 'کلسترول تام (نرمال)'],
      ranges: [[40, 100], [50, 90], [40, 150], [120, 200]],
      unit: 'mg/dL',
      color: '#E11D48'
    },
    related: ['fbs', 'hba1c', 'crp', 'lft'],
    references: [
      'AHA/ACC Guideline on the Management of Blood Cholesterol',
      'Mayo Clinic Laboratories — Lipid Panel, Serum (LIPID)'
    ]
  },
  {
    id: 'vitd',
    code: 'MCL-501',
    abbr: 'Vit D',
    nameFa: 'ویتامین D3 (۲۵-هیدروکسی)',
    nameEn: '25-Hydroxy Vitamin D, Total',
    category: 'vitamins',
    popular: true,
    urgent: false,
    shortSummary: 'دقیق‌ترین شاخص ذخایر ویتامین D بدن، کلیدی برای سلامت استخوان، جذب کلسیم و عملکرد سیستم ایمنی.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'بدون نیاز به ناشتایی.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۶ تا ۱۲ ساعت',
      tatHours: 8,
      method: 'کمی‌لومینسانس (CLIA) یا LC-MS/MS',
      stability: 'محافظت از نور مستقیم؛ ۷ روز در یخچال'
    },
    unit: 'ng/mL',
    primaryParam: '25(OH) Vitamin D',
    ranges: [
      { label: 'بزرگسالان و کودکان', min: 5, max: 120, normalLow: 30, normalHigh: 80, borderlineHigh: 100, normalText: '30 – 80 ng/mL' }
    ],
    interpretation: {
      high: [
        'بالای ۱۰۰ ng/mL: احتمال مسمومیت با ویتامین D در اثر مصرف بی‌رویه مکمل/آمپول',
        'افزایش کلسیم خون (هیپرکلسمی) و خطر سنگ کلیه'
      ],
      low: [
        'زیر ۲۰ ng/mL: کمبود قطعی (Deficiency) — درد استخوان، خستگی، ضعف عضلانی',
        '۲۰ تا ۲۹ ng/mL: ناکافی (Insufficiency)',
        'مواجهه کم با آفتاب، سوءجذب گوارشی یا چاقی'
      ],
      clinicalTip: 'سطح ۳۰ تا ۵۰ ng/mL برای اکثر افراد بزرگسال ایده‌آل است؛ مصرف خودسرانه دوز ۵۰,۰۰۰ بدون آزمایش توصیه نمی‌شود.'
    },
    prep: [
      { icon: '✅', title: 'بدون ناشتایی', desc: 'در هر ساعتی از روز قابل انجام است.' },
      { icon: '💊', title: 'فاصله با مکمل', desc: 'بهتر است ۲۴ ساعت پس از مصرف قرص دوز بالا (۵۰ هزار) آزمایش دهید.' }
    ],
    clinicalUses: [
      'تشخیص کمبود ویتامین D و پیشگیری از پوکی استخوان',
      'بررسی دردهای اسکلتی-عضلانی، خستگی و ضعف ایمنی',
      'پایش ایمنی دوزهای درمانی مکمل ویتامین D'
    ],
    chart: {
      type: 'range',
      title: 'طیف وضعیت ویتامین D در خون (ng/mL)',
      subtitle: 'طبقه‌بندی بالینی Endocrine Society',
      labels: ['کمبود شدید', 'ناکافی', 'سطح مطلوب', 'بالا / ریسک مسمومیت'],
      ranges: [[5, 20], [20, 29], [30, 80], [100, 120]],
      unit: 'ng/mL',
      color: '#D97706'
    },
    related: ['vitb12', 'tsh', 'ferritin'],
    references: [
      'Endocrine Society Clinical Practice Guideline on Vitamin D',
      'Mayo Clinic Laboratories — 25-Hydroxyvitamin D2 and D3, Serum (25HDN)'
    ]
  },
  {
    id: 'ferritin',
    code: 'MCL-102',
    abbr: 'Ferritin',
    nameFa: 'فریتین (ذخیره آهن بدن)',
    nameEn: 'Serum Ferritin',
    category: 'hematology',
    popular: true,
    urgent: false,
    shortSummary: 'حساس‌ترین معیار برای سنجش ذخایر آهن بدن و تشخیص زودرس کم‌خونی فقر آهن پیش از افت هموگلوبین.',
    fasting: { required: false, hours: 'ترجیحاً ناشتا (اگر با آهن سرم است)', note: 'به‌تنهایی نیاز به ناشتایی ندارد.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۶ ساعت',
      tatHours: 5,
      method: 'ایمونواسی کمی‌لومینسانس (CLIA)',
      stability: '۷ روز در ۲ تا ۸ درجه'
    },
    unit: 'ng/mL',
    primaryParam: 'فریتین سرم',
    ranges: [
      { label: 'مردان بالغ', min: 5, max: 450, normalLow: 30, normalHigh: 300, borderlineHigh: 380, normalText: '30 – 300 ng/mL' },
      { label: 'زنان بالغ', min: 5, max: 300, normalLow: 15, normalHigh: 150, borderlineHigh: 220, normalText: '15 – 150 ng/mL' }
    ],
    interpretation: {
      high: [
        'التهاب یا عفونت فعال در بدن (فریتین یک پروتئین فاز حاد است)',
        'بیماری‌های کبدی، کبد چرب یا هموکروماتوز (تجمع آهن)',
        'مصرف زیاد مکمل آهن یا تزریق خون مکرر'
      ],
      low: [
        'تخلیه ذخایر آهن و کم‌خونی فقر آهن (شایع‌ترین علت ریزش مو و خستگی)',
        'خون‌ریزی‌های مزمن گوارشی یا قاعدگی سنگین',
        'کاهش جذب آهن (سلیاک یا جراحی معده)'
      ],
      clinicalTip: 'در حضور التهاب (CRP بالا)، فریتین می‌تواند به‌طور کاذب نرمال یا بالا به نظر برسد حتی اگر بیمار کمبود آهن داشته باشد.'
    },
    prep: [
      { icon: '💊', title: 'قطع مکمل آهن', desc: 'در صورت انجام همزمان با آهن سرم، ۲۴ تا ۴۸ ساعت قبل قرص آهن قطع شود.' },
      { icon: '🤒', title: 'نبود عفونت حاد', desc: 'سرماخوردگی و تب می‌تواند عدد فریتین را موقتاً بالا ببرد.' }
    ],
    clinicalUses: [
      'تشخیص قطعی کمبود آهن حتی با CBC طبیعی',
      'بررسی علل ریزش مو، خستگی مزمن و سندرم پای بی‌قرار',
      'تشخیص اختلالات اضافه‌بار آهن (هموکروماتوز)'
    ],
    chart: {
      type: 'range',
      title: 'محدوده مرجع فریتین (ng/mL) در مردان، زنان و کودکان',
      subtitle: 'بازه نرمال ذخایر آهن',
      labels: ['مردان بالغ', 'زنان بالغ', 'کودکان (۱-۱۵ سال)'],
      ranges: [[30, 300], [15, 150], [12, 140]],
      unit: 'ng/mL',
      color: '#DC2626'
    },
    related: ['cbc', 'vitb12', 'crp'],
    references: [
      'WHO Guideline on Use of Ferritin Concentrations to Assess Iron Status',
      'Mayo Clinic Laboratories — Ferritin, Serum (FERR1)'
    ]
  },
  {
    id: 'lft',
    code: 'MCL-204',
    abbr: 'LFT',
    nameFa: 'آنزیم‌های کبدی (ALT / AST / ALP)',
    nameEn: 'Liver Function Tests (ALT, AST, ALP, Bilirubin)',
    category: 'biochemistry',
    popular: true,
    urgent: false,
    shortSummary: 'ارزیابی سلامت سلول‌های کبدی و مجاری صفراوی برای تشخیص کبد چرب، هپاتیت و عوارض دارویی.',
    fasting: { required: true, hours: '۸ ساعت (ترجیحی)', note: 'ناشتایی برای دقت بیلی‌روبین و همراهی با چربی توصیه می‌شود.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲.۵ میلی‌لیتر',
      turnaround: '۳ تا ۵ ساعت',
      tatHours: 4,
      method: 'فتومتریک آنزیمی (IFCC Standard)',
      stability: '۳ روز در یخچال (بدون همولیز)'
    },
    unit: 'U/L',
    primaryParam: 'آنزیم ALT (SGPT)',
    ranges: [
      { label: 'مردان بالغ', min: 0, max: 140, normalLow: 7, normalHigh: 45, borderlineHigh: 65, normalText: '7 – 45 U/L' },
      { label: 'زنان بالغ', min: 0, max: 120, normalLow: 7, normalHigh: 35, borderlineHigh: 55, normalText: '7 – 35 U/L' }
    ],
    subParams: [
      { name: 'AST (SGOT)', range: '8 – 40 U/L', note: 'در کبد، قلب و عضلات وجود دارد' },
      { name: 'آلکالن فسفاتاز (ALP)', range: '44 – 147 U/L', note: 'شاخص مجاری صفراوی و استخوان' },
      { name: 'بیلی‌روبین تام', range: '0.2 – 1.2 mg/dL', note: 'بررسی زردی (یرقان)' },
      { name: 'آلبومین سرم', range: '3.5 – 5.0 g/dL', note: 'توانایی ساخت پروتئین در کبد' }
    ],
    interpretation: {
      high: [
        'کبد چرب غیرالکلی (شایع‌ترین علت افزایش خفیف ALT)',
        'هپاتیت‌های ویروسی (A, B, C) یا مصرف الکل',
        'عوارض دارویی (مسکن‌ها، استاتین‌ها، مکمل‌های بدنسازی)'
      ],
      low: [
        'مقادیر پایین ALT و AST معمولاً طبیعی و بی‌خطر هستند',
        'کمبود شدید ویتامین B6 (در موارد نادر)'
      ],
      clinicalTip: 'ورزش بسیار سنگین عضلانی می‌تواند AST را موقتاً افزایش دهد؛ ALT اختصاصی‌تر برای کبد است.'
    },
    prep: [
      { icon: '⏳', title: 'ناشتایی ۸ ساعته', desc: 'برای جلوگیری از کدورت سرم و افزایش دقت بیلی‌روبین.' },
      { icon: '🏋️', title: 'پرهیز از ورزش سنگین', desc: '۲۴ ساعت قبل از تمرینات بدنسازی شدید خودداری کنید.' },
      { icon: '💊', title: 'لیست داروها', desc: 'مصرف مسکن‌ها یا مکمل‌های گیاهی را یادداشت کنید.' }
    ],
    clinicalUses: [
      'غربالگری و پایش کبد چرب',
      'بررسی ایمنی کبد هنگام مصرف داروهای طولانی‌مدت',
      'تشخیص علت زردی پوست، خارش یا درد راست شکم'
    ],
    chart: {
      type: 'range',
      title: 'محدوده نرمال آنزیم‌های اصلی کبدی (U/L)',
      subtitle: 'بازه استاندارد بزرگسالان',
      labels: ['ALT (مردان)', 'ALT (زنان)', 'AST (بزرگسالان)', 'ALP (بزرگسالان)'],
      ranges: [[7, 45], [7, 35], [8, 40], [44, 147]],
      unit: 'U/L',
      color: '#0057B8'
    },
    related: ['lipid', 'fbs', 'creat'],
    references: [
      'ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries',
      'Mayo Clinic Laboratories — Alanine Aminotransferase (ALT), Serum'
    ]
  },
  {
    id: 'creat',
    code: 'MCL-203',
    abbr: 'Creat',
    nameFa: 'کراتینین و عملکرد کلیه (eGFR)',
    nameEn: 'Serum Creatinine & Estimated GFR',
    category: 'biochemistry',
    popular: true,
    urgent: true,
    shortSummary: 'شاخص کلیدی ارزیابی قدرت تصفیه کلیه‌ها و تشخیص زودرس نارسایی حاد یا مزمن کلیوی.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'پرهیز از گوشت قرمز زیاد در وعده قبل توصیه می‌شود.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۲ تا ۴ ساعت',
      tatHours: 3,
      method: 'آنزیمی یا Jaffe کالیبره‌شده (IDMS-Traceable)',
      stability: '۷ روز در یخچال'
    },
    unit: 'mg/dL',
    primaryParam: 'کراتینین سرم',
    ranges: [
      { label: 'مردان بالغ', min: 0.3, max: 3.0, normalLow: 0.74, normalHigh: 1.35, borderlineHigh: 1.6, normalText: '0.74 – 1.35 mg/dL' },
      { label: 'زنان بالغ', min: 0.3, max: 2.5, normalLow: 0.59, normalHigh: 1.04, borderlineHigh: 1.3, normalText: '0.59 – 1.04 mg/dL' }
    ],
    subParams: [
      { name: 'eGFR (نرخ فیلتراسیون)', range: '> 90 mL/min/1.73m²', note: 'دقیق‌ترین معیار عملکرد کلیه' },
      { name: 'اوره خون (BUN)', range: '7 – 20 mg/dL', note: 'تکمیل‌کننده ارزیابی کلیوی و آب بدن' }
    ],
    interpretation: {
      high: [
        'کاهش عملکرد کلیه‌ها (بیماری مزمن یا آسیب حاد کلیوی)',
        'کم‌آبی شدید بدن یا انسداد مجاری ادراری (سنگ کلیه)',
        'مصرف مکمل کراتین بدنسازی یا داروهای ضدالتهاب (NSAIDs)'
      ],
      low: [
        'کاهش توده عضلانی (سالمندی یا لاغری شدید)',
        'بارداری (به‌علت افزایش طبیعی تصفیه کلیوی)'
      ],
      clinicalTip: 'تفسیر کراتینین باید همیشه همراه با عدد eGFR (محاسبه‌شده بر اساس سن و جنس) انجام شود.'
    },
    prep: [
      { icon: '🥩', title: 'پرهیز از پروتئین سنگین', desc: 'شب قبل از مصرف حجم زیاد گوشت قرمز و مکمل کراتین خودداری کنید.' },
      { icon: '💧', title: 'هیدراتاسیون', desc: 'آب کافی بنوشید تا کم‌آبی نتیجه را بالا نبرد.' }
    ],
    clinicalUses: [
      'چکاپ سلامت کلیه‌ها به‌ویژه در بیماران دیابتی و فشارخونی',
      'بررسی پیش از تزریق ماده حاجب سی‌تی‌اسکن یا MRI',
      'تنظیم دوز داروهایی که از راه کلیه دفع می‌شوند'
    ],
    chart: {
      type: 'curve',
      title: 'مراحل عملکرد کلیه بر اساس eGFR (mL/min)',
      subtitle: 'استاندارد KDIGO برای دسته‌بندی سلامت کلیه',
      labels: ['نرمال (G1)', 'کاهش خفیف (G2)', 'متوسط (G3a)', 'متوسط-شدید (G3b)', 'شدید (G4)', 'نارسایی (G5)'],
      values: [100, 75, 52, 37, 22, 10],
      datasetLabel: 'میانگین eGFR',
      color: '#0284C7'
    },
    related: ['ua', 'fbs', 'lft'],
    references: [
      'KDIGO 2024 Clinical Practice Guideline for Chronic Kidney Disease',
      'Mayo Clinic Laboratories — Creatinine with eGFR, Serum (CREG)'
    ]
  },
  {
    id: 'crp',
    code: 'MCL-601',
    abbr: 'CRP',
    nameFa: 'پروتئین واکنشی C (شاخص التهاب)',
    nameEn: 'C-Reactive Protein (hs-CRP / Quantitative CRP)',
    category: 'immunology',
    popular: false,
    urgent: true,
    shortSummary: 'نشانگر حساس و سریع التهاب حاد، عفونت باکتریایی و در نوع hs-CRP شاخص ریسک التهابی قلب.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'بدون نیاز به ناشتایی.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۲ تا ۴ ساعت',
      tatHours: 3,
      method: 'ایمونوتوربیدیمتری (Immunoturbidimetric)',
      stability: '۷ روز در یخچال'
    },
    unit: 'mg/L',
    primaryParam: 'CRP کمی',
    ranges: [
      { label: 'بزرگسالان (التهاب عمومی)', min: 0, max: 30, normalLow: 0, normalHigh: 5.0, borderlineHigh: 10.0, normalText: '< 5.0 mg/L' },
      { label: 'ریسک قلبی (hs-CRP)', min: 0, max: 10, normalLow: 0, normalHigh: 1.0, borderlineHigh: 3.0, normalText: '< 1.0 mg/L (ریسک کم)' }
    ],
    interpretation: {
      high: [
        'عفونت‌های حاد باکتریایی (معمولاً افزایش چشمگیر)',
        'بیماری‌های خودایمنی و روماتیسمی (آرتریت روماتوئید، لوپوس)',
        'آسیب بافتی، جراحی اخیر یا التهاب عروقی'
      ],
      low: [
        'مقدار پایین (< 1 mg/L) نشان‌دهنده نبود التهاب سیستمیک و وضعیت مطلوب است'
      ],
      clinicalTip: 'CRP طی ۶ ساعت از شروع التهاب بالا می‌رود و سریع‌تر از ESR به درمان پاسخ می‌دهد.'
    },
    prep: [
      { icon: '✅', title: 'بدون ناشتایی', desc: 'در هر ساعت از روز قابل نمونه‌گیری است.' },
      { icon: '🏃', title: 'پرهیز از ورزش شدید', desc: 'برای hs-CRP قلبی، ۲۴ ساعت قبل ورزش سنگین نداشته باشید.' }
    ],
    clinicalUses: [
      'تشخیص افتراقی و پیگیری پاسخ به آنتی‌بیوتیک در عفونت‌ها',
      'پایش فعالیت بیماری‌های التهابی و روماتیسمی',
      'ارزیابی ریسک قلبی‌عروقی (با تست hs-CRP)'
    ],
    chart: {
      type: 'range',
      title: 'تفسیر سطوح hs-CRP در ارزیابی ریسک قلبی (mg/L)',
      subtitle: 'راهنمای AHA / CDC',
      labels: ['ریسک قلبی پایین', 'ریسک متوسط', 'ریسک بالا', 'التهاب/عفونت حاد'],
      ranges: [[0, 1], [1, 3], [3, 10], [10, 30]],
      unit: 'mg/L',
      color: '#0D9488'
    },
    related: ['esr', 'rf', 'lipid'],
    references: [
      'AHA/CDC Scientific Statement: Markers of Inflammation and Cardiovascular Disease',
      'Mayo Clinic Laboratories — C-Reactive Protein, Serum (CRPS)'
    ]
  },
  {
    id: 'vitb12',
    code: 'MCL-502',
    abbr: 'Vit B12',
    nameFa: 'ویتامین B12 (کوبالامین)',
    nameEn: 'Vitamin B12 (Cobalamin), Serum',
    category: 'vitamins',
    popular: true,
    urgent: false,
    shortSummary: 'ویتامین ضروری برای خون‌سازی، ساخت DNA و سلامت غلاف اعصاب؛ کمبود آن باعث کم‌خونی و گزگز اندام می‌شود.',
    fasting: { required: false, hours: '۶ ساعت (ترجیحی)', note: 'ناشتایی کوتاه‌مدت توصیه می‌شود ولی الزامی نیست.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۸ ساعت',
      tatHours: 6,
      method: 'کمی‌لومینسانس (CLIA)',
      stability: 'محافظت از نور؛ ۴۸ ساعت در یخچال'
    },
    unit: 'pg/mL',
    primaryParam: 'ویتامین B12',
    ranges: [
      { label: 'بزرگسالان', min: 100, max: 1200, normalLow: 211, normalHigh: 911, borderlineHigh: 1050, normalText: '211 – 911 pg/mL' }
    ],
    interpretation: {
      high: [
        'مصرف مکمل یا تزریق اخیر آمپول نوروبیون / B12',
        'در موارد بدون مکمل: نیاز به بررسی کبدی یا هماتولوژیک'
      ],
      low: [
        'رژیم گیاه‌خواری سخت (وگان) بدون مکمل',
        'مصرف طولانی‌مدت متفورمین یا داروهای معده (امپرازول/پنتوپرازول)',
        'سوءجذب گوارشی (کم‌خونی پرنیشیوز، گاستریت آتروفیک)'
      ],
      clinicalTip: 'مقادیر مرزی ۲۰۰ تا ۳۵۰ pg/mL در افراد دارای علائم عصبی (بی‌حسی دست‌وپا یا فراموشی) ممکن است نیاز به درمان داشته باشد.'
    },
    prep: [
      { icon: '💉', title: 'فاصله با تزریق', desc: 'پس از تزریق آمپول B12 حداقل ۲ هفته برای ارزیابی واقعی صبر کنید.' },
      { icon: '💊', title: 'اعلام داروها', desc: 'مصرف متفورمین و داروهای ضداسید معده را اطلاع دهید.' }
    ],
    clinicalUses: [
      'بررسی کم‌خونی با MCV بالا (مگالوبلاستیک)',
      'ارزیابی گزگز و بی‌حسی اندام‌ها، خستگی و افت حافظه',
      'پایش بیماران دیابتی مصرف‌کننده متفورمین'
    ],
    chart: {
      type: 'range',
      title: 'طبقه‌بندی سطح سرمی ویتامین B12 (pg/mL)',
      subtitle: 'بازه کمبود، مرزی و طبیعی',
      labels: ['کمبود قطعی', 'ناحیه مرزی (خاکستری)', 'طبیعی و مطلوب'],
      ranges: [[100, 200], [200, 350], [350, 911]],
      unit: 'pg/mL',
      color: '#D97706'
    },
    related: ['cbc', 'ferritin', 'vitd'],
    references: [
      'Mayo Clinic Laboratories — Vitamin B12 Assay, Serum (B12)',
      'British Committee for Standards in Haematology — Cobalamin & Folate Guidelines'
    ]
  },
  {
    id: 'esr',
    code: 'MCL-103',
    abbr: 'ESR',
    nameFa: 'سرعت رسوب گلبول قرمز',
    nameEn: 'Erythrocyte Sedimentation Rate',
    category: 'hematology',
    popular: false,
    urgent: false,
    shortSummary: 'تست غیر اختصاصی برای کشف التهاب‌های مزمن، عفونت‌ها و بیماری‌های روماتیسمی.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'بدون نیاز به ناشتایی.' },
    specimen: {
      type: 'خون کامل وریدی',
      tubeName: 'لوله درب بنفش (EDTA) یا سیاه',
      tubeHex: '#A855F7',
      volume: '۲ میلی‌لیتر',
      turnaround: '۲ تا ۳ ساعت',
      tatHours: 2.5,
      method: 'وسترگرن اصلاح‌شده (Modified Westergren)',
      stability: '۴ ساعت در دمای اتاق'
    },
    unit: 'mm/hr',
    primaryParam: 'ESR (ساعت اول)',
    ranges: [
      { label: 'مردان زیر ۵۰ سال', min: 0, max: 60, normalLow: 0, normalHigh: 15, borderlineHigh: 25, normalText: '0 – 15 mm/hr' },
      { label: 'زنان زیر ۵۰ سال', min: 0, max: 60, normalLow: 0, normalHigh: 20, borderlineHigh: 30, normalText: '0 – 20 mm/hr' },
      { label: 'سالمندان بالای ۵۰ سال', min: 0, max: 70, normalLow: 0, normalHigh: 30, borderlineHigh: 40, normalText: '0 – 30 mm/hr' }
    ],
    interpretation: {
      high: [
        'بیماری‌های التهابی و خودایمنی (آرتریت روماتوئید، آرتریت تمپورال)',
        'عفونت‌های حاد یا مزمن',
        'کم‌خونی شدید یا بارداری (افزایش غیرالتهابی)'
      ],
      low: [
        'مقادیر نزدیک صفر طبیعی هستند',
        'پلی‌سیتمی (غلظت خون بالا)'
      ],
      clinicalTip: 'ESR با افزایش سن به‌طور طبیعی بالاتر می‌رود و معمولاً کنار CRP تفسیر می‌شود.'
    },
    prep: [
      { icon: '✅', title: 'بدون آمادگی خاص', desc: 'در هر زمان از روز قابل انجام است.' }
    ],
    clinicalUses: [
      'غربالگری و پیگیری فعالیت بیماری‌های روماتیسمی',
      'کمک به تشخیص عفونت‌های مزمن استخوان و مفاصل'
    ],
    chart: {
      type: 'range',
      title: 'حداکثر مقدار نرمال ESR بر اساس سن و جنس (mm/hr)',
      subtitle: 'افزایش فیزیولوژیک حد بالا با سن',
      labels: ['مردان < ۵۰ سال', 'زنان < ۵۰ سال', 'مردان > ۵۰ سال', 'زنان > ۵۰ سال'],
      ranges: [[0, 15], [0, 20], [0, 20], [0, 30]],
      unit: 'mm/hr',
      color: '#DC2626'
    },
    related: ['crp', 'rf', 'cbc'],
    references: [
      'CLSI H02-A5: Procedures for the Erythrocyte Sedimentation Rate Test',
      'Mayo Clinic Laboratories — Sedimentation Rate, Blood (SEDR)'
    ]
  },
  {
    id: 'trop',
    code: 'MCL-302',
    abbr: 'hs-TnI',
    nameFa: 'تروپونین قلبی با حساسیت بالا',
    nameEn: 'High-Sensitivity Cardiac Troponin I',
    category: 'cardiology',
    popular: false,
    urgent: true,
    shortSummary: 'تخصصی‌ترین نشانگر اورژانسی آسیب عضله قلب و تشخیص قطعی سکته قلبی حاد (MI).',
    fasting: { required: false, hours: 'نیاز ندارد (اورژانسی)', note: 'در موارد درد قفسه سینه فوراً انجام می‌شود.' },
    specimen: {
      type: 'سرم یا پلاسمای هپارینه',
      tubeName: 'لوله درب زرد (ژل‌دار) / سبز',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴۵ تا ۶۰ دقیقه (اورژانسی)',
      tatHours: 1,
      method: 'ایمونواسی با حساسیت بالا (High-Sensitivity CLIA)',
      stability: '۲۴ ساعت در یخچال'
    },
    unit: 'ng/L',
    primaryParam: 'hs-Troponin I',
    ranges: [
      { label: 'مردان', min: 0, max: 100, normalLow: 0, normalHigh: 19, borderlineHigh: 34, normalText: '< 19 ng/L' },
      { label: 'زنان', min: 0, max: 100, normalLow: 0, normalHigh: 14, borderlineHigh: 26, normalText: '< 14 ng/L' }
    ],
    interpretation: {
      high: [
        'سکته قلبی حاد (انفارکتوس میوکارد) — نیازمند اقدام اورژانسی',
        'میوکاردیت (التهاب عضله قلب) یا نارسایی حاد قلبی',
        'آمبولی ریه، سپسیس یا نارسایی پیشرفته کلیوی'
      ],
      low: [
        'مقدار بسیار پایین (< 5 ng/L) با احتمال بالا آسیب حاد قلبی را رد می‌کند'
      ],
      clinicalTip: 'در درد قفسه سینه، تکرار تروپونین پس از ۱ تا ۳ ساعت برای مشاهده روند افزایش یا ثبات (Delta Change) حیاتی است.'
    },
    prep: [
      { icon: '🚑', title: 'تست اورژانسی', desc: 'نیازی به ناشتایی نیست؛ زمان شروع درد قفسه سینه مهم است.' }
    ],
    clinicalUses: [
      'تشخیص سریع سکته قلبی در اورژانس',
      'بررسی آسیب میوکارد در میوکاردیت و نارسایی قلبی'
    ],
    chart: {
      type: 'curve',
      title: 'منحنی کلاسیک افزایش تروپونین پس از آسیب حاد قلبی',
      subtitle: 'تغییرات نسبی در ساعات اولیه تا روزهای پس از رویداد قلبی',
      labels: ['0h', '3h', '6h', '12h', '24h', '48h', '72h', '120h'],
      values: [5, 35, 110, 240, 320, 210, 120, 45],
      datasetLabel: 'سطح نسبی تروپونین (ng/L)',
      color: '#E11D48'
    },
    related: ['lipid', 'crp', 'ptinr'],
    references: [
      'Fourth Universal Definition of Myocardial Infarction (ESC/ACC/AHA)',
      'Mayo Clinic Laboratories — Troponin T / I High-Sensitivity'
    ]
  },
  {
    id: 'cortisol',
    code: 'MCL-402',
    abbr: 'Cortisol',
    nameFa: 'کورتیزول صبحگاهی (هورمون استرس)',
    nameEn: 'Cortisol, AM Serum',
    category: 'endocrinology',
    popular: false,
    urgent: false,
    shortSummary: 'ارزیابی عملکرد غدد فوق‌کلیوی (آدرنال) و محور هیپوفیز-آدرنال در صبح زود.',
    fasting: { required: false, hours: 'ترجیحاً ناشتا (ساعت ۸ صبح)', note: 'زمان دقیق نمونه‌گیری (۷ تا ۹ صبح) حیاتی است.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۸ ساعت',
      tatHours: 6,
      method: 'الکتروکمی‌لومینسانس (ECLIA)',
      stability: '۵ روز در یخچال'
    },
    unit: 'µg/dL',
    primaryParam: 'کورتیزول ۸ صبح',
    ranges: [
      { label: 'صبح (۷ تا ۹ AM)', min: 1, max: 32, normalLow: 6.2, normalHigh: 19.4, borderlineHigh: 23.0, normalText: '6.2 – 19.4 µg/dL' },
      { label: 'عصر (۴ تا ۶ PM)', min: 1, max: 20, normalLow: 2.3, normalHigh: 11.9, borderlineHigh: 15.0, normalText: '2.3 – 11.9 µg/dL' }
    ],
    interpretation: {
      high: [
        'سندرم کوشینگ (ترشح بیش از حد کورتیزول)',
        'استرس شدید جسمی یا روحی، بی‌خوابی شب قبل',
        'مصرف داروهای کورتونی یا قرص‌های استروژن'
      ],
      low: [
        'نارسایی غده فوق‌کلیه (بیماری آدیسون)',
        'قطع ناگهانی داروهای کورتونی پس از مصرف طولانی',
        'کم‌کاری هیپوفیز'
      ],
      clinicalTip: 'کورتیزول ریتم شبانه‌روزی شدید دارد؛ بیشترین سطح در ساعت ۸ صبح و کمترین سطح در نیمه‌شب است.'
    },
    prep: [
      { icon: '⏰', title: 'نمونه‌گیری ۷ تا ۹ صبح', desc: 'حداکثر ۲ ساعت پس از بیدار شدن در آزمایشگاه حاضر شوید.' },
      { icon: '🧘', title: 'آرامش ۱۵ دقیقه‌ای', desc: 'پیش از خون‌گیری ۱۵ دقیقه بنشینید و استراحت کنید.' },
      { icon: '💊', title: 'داروهای کورتونی', desc: 'مصرف پردنیزولون یا دگزامتازون را به آزمایشگاه اعلام کنید.' }
    ],
    clinicalUses: [
      'تشخیص نارسایی آدرنال (ضعف، افت فشار، تیرگی پوست)',
      'بررسی اولیه سندرم کوشینگ (افزایش وزن مرکزی، فشار خون)'
    ],
    chart: {
      type: 'curve',
      title: 'ریتم شبانه‌روزی طبیعی ترشح کورتیزول در ۲۴ ساعت',
      subtitle: 'اوج ترشح صبحگاهی و افت شبانه (µg/dL)',
      labels: ['4 AM', '8 AM (اوج)', '12 PM', '4 PM', '8 PM', '12 AM (کف)'],
      values: [8.5, 16.5, 11.0, 7.2, 4.1, 2.4],
      datasetLabel: 'میانگین کورتیزول سرم (µg/dL)',
      color: '#7C3AED'
    },
    related: ['tsh', 'prolactin', 'fbs'],
    references: [
      'Endocrine Society Guidelines — Diagnosis of Cushing Syndrome & Adrenal Insufficiency',
      'Mayo Clinic Laboratories — Cortisol, Serum (CORT)'
    ]
  },
  {
    id: 'prolactin',
    code: 'MCL-403',
    abbr: 'PRL',
    nameFa: 'پرولاکتین',
    nameEn: 'Prolactin, Serum',
    category: 'endocrinology',
    popular: false,
    urgent: false,
    shortSummary: 'هورمون هیپوفیزی مؤثر در شیردهی و تنظیم چرخه هورمونی؛ افزایش آن باعث اختلال قاعدگی یا ناباروری می‌شود.',
    fasting: { required: false, hours: 'ترجیحاً ناشتا (۲-۳ ساعت پس از بیداری)', note: 'زمان بیدار شدن بسیار مهم است.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۶ ساعت',
      tatHours: 5,
      method: 'الکتروکمی‌لومینسانس (ECLIA)',
      stability: '۷ روز در یخچال'
    },
    unit: 'ng/mL',
    primaryParam: 'پرولاکتین سرم',
    ranges: [
      { label: 'زنان غیرباردار', min: 0, max: 50, normalLow: 4.8, normalHigh: 23.3, borderlineHigh: 30.0, normalText: '4.8 – 23.3 ng/mL' },
      { label: 'مردان بالغ', min: 0, max: 35, normalLow: 4.0, normalHigh: 15.2, borderlineHigh: 20.0, normalText: '4.0 – 15.2 ng/mL' }
    ],
    interpretation: {
      high: [
        'بارداری و شیردهی (افزایش طبیعی)',
        'پرولاکتینوما (آدنوم خوش‌خیم هیپوفیز) یا کم‌کاری تیروئید',
        'استرس، کم‌خوابی، یا مصرف برخی داروهای اعصاب و معده (متوکلوپرامید)'
      ],
      low: [
        'مصرف داروهای کاهنده پرولاکتین (کابرگولین)',
        'کم‌کاری شدید هیپوفیز (نادر)'
      ],
      clinicalTip: 'بیشترین خطای افزایش کاذب پرولاکتین به علت نمونه‌گیری بلافاصله پس از بیدار شدن یا استرس هنگام خون‌گیری است.'
    },
    prep: [
      { icon: '⏰', title: '۲ تا ۳ ساعت پس از بیداری', desc: 'بلافاصله بعد از خواب آزمایش ندهید (در خواب بالاست).' },
      { icon: '🧘', title: 'آرامش و پرهیز', desc: 'شب قبل خواب کافی داشته باشید و از ورزش شدید و تحریک سینه پرهیز کنید.' }
    ],
    clinicalUses: [
      'بررسی بی‌نظمی قاعدگی، ترشح شیر غیرطبیعی (گالاکتوره) و ناباروری',
      'ارزیابی سردرد و اختلالات هیپوفیز'
    ],
    chart: {
      type: 'range',
      title: 'محدوده نرمال پرولاکتین (ng/mL) بر اساس وضعیت فیزیولوژیک',
      subtitle: 'تفاوت مردان، زنان غیرباردار و دوران بارداری',
      labels: ['مردان بالغ', 'زنان غیرباردار', 'بارداری (سه‌ماهه ۱)', 'بارداری (سه‌ماهه ۳)'],
      ranges: [[4.0, 15.2], [4.8, 23.3], [10, 90], [50, 210]],
      unit: 'ng/mL',
      color: '#7C3AED'
    },
    related: ['tsh', 'cortisol'],
    references: [
      'Endocrine Society — Diagnosis and Treatment of Hyperprolactinemia',
      'Mayo Clinic Laboratories — Prolactin, Serum (PRL)'
    ]
  },
  {
    id: 'rf',
    code: 'MCL-602',
    abbr: 'RF',
    nameFa: 'فاکتور روماتوئید',
    nameEn: 'Rheumatoid Factor, Quantitative',
    category: 'immunology',
    popular: false,
    urgent: false,
    shortSummary: 'آنتی‌بادی مرتبط با آرتریت روماتوئید و برخی بیماری‌های خودایمنی مفاصل.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'در هر زمان قابل انجام است.' },
    specimen: {
      type: 'سرم خون',
      tubeName: 'لوله درب زرد (ژل‌دار SST)',
      tubeHex: '#FACC15',
      volume: '۲ میلی‌لیتر',
      turnaround: '۴ تا ۶ ساعت',
      tatHours: 5,
      method: 'توربیدیمتری یا نفلومتری کمی',
      stability: '۷ روز در یخچال'
    },
    unit: 'IU/mL',
    primaryParam: 'فاکتور روماتوئید (RF)',
    ranges: [
      { label: 'بزرگسالان', min: 0, max: 60, normalLow: 0, normalHigh: 14, borderlineHigh: 20, normalText: '< 14 IU/mL (منفی)' }
    ],
    interpretation: {
      high: [
        'آرتریت روماتوئید (در حدود ۷۰ تا ۸۰٪ بیماران مثبت است)',
        'سندرم شوگرن، لوپوس یا عفونت‌های مزمن ویروسی (هپاتیت C)',
        'در ۵ تا ۱۰٪ افراد سالم مسن می‌تواند خفیفاً مثبت باشد'
      ],
      low: [
        'نتیجه منفی (< 14) احتمال آرتریت روماتوئید را کم می‌کند ولی به‌تنهایی رد نمی‌کند'
      ],
      clinicalTip: 'تست Anti-CCP اختصاصی‌تر از RF برای تشخیص قطعی آرتریت روماتوئید است.'
    },
    prep: [
      { icon: '✅', title: 'بدون نیاز به ناشتایی', desc: 'نیازی به قطع داروهای مسکن نیست.' }
    ],
    clinicalUses: [
      'بررسی درد، تورم و خشکی صبحگاهی مفاصل دست و پا',
      'کمک به تشخیص افتراقی بیماری‌های روماتیسمی'
    ],
    chart: {
      type: 'range',
      title: 'تفسیر کمی تیتر فاکتور روماتوئید (IU/mL)',
      subtitle: 'بازه منفی، مثبت ضعیف و مثبت قوی',
      labels: ['منفی (طبیعی)', 'مثبت ضعیف / مرزی', 'مثبت قوی (ارزش بالینی بالا)'],
      ranges: [[0, 14], [15, 42], [43, 100]],
      unit: 'IU/mL',
      color: '#0D9488'
    },
    related: ['crp', 'esr'],
    references: [
      'ACR/EULAR Classification Criteria for Rheumatoid Arthritis',
      'Mayo Clinic Laboratories — Rheumatoid Factor, Serum (RF)'
    ]
  },
  {
    id: 'ua',
    code: 'MCL-701',
    abbr: 'U/A',
    nameFa: 'آزمایش کامل ادرار',
    nameEn: 'Urinalysis (Macroscopic, Dipstick & Microscopic)',
    category: 'urinalysis',
    popular: true,
    urgent: true,
    shortSummary: 'بررسی فیزیکی، شیمیایی و میکروسکوپی ادرار برای تشخیص عفونت ادراری، سنگ کلیه، دیابت و بیماری‌های کلیوی.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'نمونه اول صبح بهترین غلظت را دارد.' },
    specimen: {
      type: 'ادرار میان‌جریان (Midstream)',
      tubeName: 'ظرف استریل ادرار (درب پیچ‌دار)',
      tubeHex: '#22D3EE',
      volume: '۲۰ تا ۳۰ میلی‌لیتر',
      turnaround: '۱ تا ۳ ساعت',
      tatHours: 2,
      method: 'نوار شیمیایی اتوماتیک + میکروسکوپ رسوب ادرار',
      stability: 'حداکثر ۲ ساعت در دمای اتاق'
    },
    unit: 'pH',
    primaryParam: 'اسیدیته ادرار (pH)',
    ranges: [
      { label: 'بزرگسالان و کودکان', min: 4.5, max: 9.0, normalLow: 5.0, normalHigh: 7.5, borderlineHigh: 8.0, normalText: '5.0 – 7.5 (معمولاً ~6.0)' }
    ],
    subParams: [
      { name: 'وزن مخصوص (SG)', range: '1.005 – 1.030', note: 'نشان‌دهنده غلظت و هیدراتاسیون' },
      { name: 'پروتئین و گلوکز', range: 'Negative (منفی)', note: 'مثبت شدن نیازمند بررسی کلیه/قند' },
      { name: 'گلبول سفید (WBC)', range: '0 – 3 /HPF', note: 'افزایش نشانه عفونت ادراری' },
      { name: 'گلبول قرمز (RBC)', range: '0 – 2 /HPF', note: 'سنگ کلیه، عفونت یا التهاب' }
    ],
    interpretation: {
      high: [
        'pH قلیایی (> 7.5): عفونت ادراری با برخی باکتری‌ها یا رژیم گیاهی',
        'افزایش WBC و نیتریت مثبت: نشانه قوی عفونت مجاری ادراری (UTI)'
      ],
      low: [
        'pH بسیار اسیدی (< 5.0): کم‌آبی، رژیم پرپروتئین یا ریسک سنگ اسید اوریکی',
        'وزن مخصوص بسیار پایین: مصرف زیاد مایعات یا اختلال تغلیظ کلیه'
      ],
      clinicalTip: 'شست‌وشوی ناحیه و جمع‌آوری بخش میانی ادرار (Midstream) از آلودگی کاذب با باکتری و سلول اپی‌تلیال جلوگیری می‌کند.'
    },
    prep: [
      { icon: '🧼', title: 'روش میان‌جریان', desc: 'ابتدای ادرار را دور بریزید و بخش میانی را در ظرف استریل جمع کنید.' },
      { icon: '⏱️', title: 'تحویل سریع', desc: 'نمونه باید ظرف حداکثر ۱ تا ۲ ساعت به آزمایشگاه تحویل داده شود.' },
      { icon: '🩸', title: 'دوران قاعدگی', desc: 'در بانوان، بهتر است ۳ روز پس از پایان قاعدگی انجام شود.' }
    ],
    clinicalUses: [
      'تشخیص سریع عفونت ادراری (سوزش، تکرر ادرار)',
      'بررسی وجود خون، پروتئین و کریستال‌های سنگ‌ساز',
      'چکاپ پایه سلامت کلیه‌ها و مجاری ادراری'
    ],
    chart: {
      type: 'range',
      title: 'محدوده نرمال پارامترهای کلیدی ادرار',
      subtitle: 'شاخص‌های فیزیکی و میکروسکوپی',
      labels: ['pH ادرار', 'WBC (/HPF)', 'RBC (/HPF)'],
      ranges: [[5.0, 7.5], [0, 3], [0, 2]],
      unit: '',
      color: '#0284C7'
    },
    related: ['creat', 'fbs'],
    references: [
      'CLSI GP16-A3: Urinalysis Approved Guideline',
      'Mayo Clinic Laboratories — Urinalysis with Reflex to Microscopy (UARM)'
    ]
  },
  {
    id: 'ptinr',
    code: 'MCL-801',
    abbr: 'PT / INR',
    nameFa: 'زمان پروترومبین و شاخص INR',
    nameEn: 'Prothrombin Time & International Normalized Ratio',
    category: 'coagulation',
    popular: false,
    urgent: true,
    shortSummary: 'سنجش مسیر خارجی انعقاد خون برای پایش ایمن داروی وارفارین و ارزیابی پیش از عمل جراحی.',
    fasting: { required: false, hours: 'نیاز ندارد', note: 'رعایت ثبات مصرف سبزیجات برگ‌سبز در مصرف‌کنندگان وارفارین مهم است.' },
    specimen: {
      type: 'پلاسمای سیتراته',
      tubeName: 'لوله درب آبی (سیترات سدیم)',
      tubeHex: '#38BDF8',
      volume: '۲.۷ میلی‌لیتر (دقیقاً تا خط نشانه)',
      turnaround: '۱ تا ۳ ساعت',
      tatHours: 2,
      method: 'کواگولومتری نوری/مکانیکی',
      stability: '۲۴ ساعت در دمای اتاق'
    },
    unit: 'INR',
    primaryParam: 'شاخص INR',
    ranges: [
      { label: 'افراد عادی (بدون وارفارین)', min: 0.5, max: 5.0, normalLow: 0.8, normalHigh: 1.2, borderlineHigh: 1.5, normalText: '0.8 – 1.2' },
      { label: 'هدف درمانی وارفارین (استاندارد)', min: 0.5, max: 5.5, normalLow: 2.0, normalHigh: 3.0, borderlineHigh: 3.5, normalText: '2.0 – 3.0' }
    ],
    interpretation: {
      high: [
        'رقیق بودن بیش از حد خون (افزایش خطر خون‌ریزی در INR > 4.0)',
        'دوز بالای وارفارین یا تداخل با آنتی‌بیوتیک‌ها',
        'بیماری شدید کبدی یا کمبود ویتامین K'
      ],
      low: [
        'در بیماران مصرف‌کننده وارفارین: اثر ناکافی دارو و خطر لخته شدن خون',
        'مصرف ناگهانی حجم زیاد سبزیجات غنی از ویتامین K (اسفناج، کلم)'
      ],
      clinicalTip: 'در بیماران دارای دریچه قلبی مکانیکی، محدوده هدف INR معمولاً ۲.۵ تا ۳.۵ توسط پزشک قلب تعیین می‌شود.'
    },
    prep: [
      { icon: '🥬', title: 'ثبات رژیم ویتامین K', desc: 'در مصرف وارفارین، رژیم سبزیجات سبز را ناگهان تغییر ندهید.' },
      { icon: '💊', title: 'اطلاع دوز وارفارین', desc: 'دوز دقیق داروی مصرفی هفته اخیر را به پذیرش اعلام کنید.' }
    ],
    clinicalUses: [
      'تنظیم دقیق دوز داروی ضدانعقاد وارفارین',
      'ارزیابی ریسک خون‌ریزی پیش از جراحی‌ها',
      'سنجش عملکرد ساخت فاکتورهای انعقادی در کبد'
    ],
    chart: {
      type: 'range',
      title: 'محدوده‌های هدف INR در شرایط مختلف بالینی',
      subtitle: 'تفاوت افراد عادی با اهداف درمانی ضدانعقاد',
      labels: ['افراد عادی', 'وارفارین (فیبریلاسیون دهلیزی/DVT)', 'دریچه مکانیکی قلب'],
      ranges: [[0.8, 1.2], [2.0, 3.0], [2.5, 3.5]],
      unit: 'INR',
      color: '#4F46E5'
    },
    related: ['cbc', 'lft', 'trop'],
    references: [
      'CHEST Guideline: Antithrombotic Therapy and Prevention of Thrombosis',
      'Mayo Clinic Laboratories — Prothrombin Time (PT) with INR, Plasma'
    ]
  }
];

const CHECKUP_PANELS = [
  {
    id: 'general-checkup',
    title: 'پنل چکاپ کامل و سالانه',
    badge: 'پرمخاطب‌ترین',
    desc: 'ارزیابی جامع خون، قند، چربی، کبد، کلیه و ادرار برای بزرگسالان سالم.',
    tests: ['cbc', 'fbs', 'lipid', 'lft', 'creat', 'ua']
  },
  {
    id: 'thyroid-fatigue',
    title: 'پنل خستگی، ریزش مو و تیروئید',
    badge: 'تخصصی',
    desc: 'بررسی شایع‌ترین علل خستگی مزمن، ریزش مو، ضعف و تغییرات وزن.',
    tests: ['tsh', 'ferritin', 'vitd', 'vitb12', 'cbc']
  },
  {
    id: 'cardio-metabolic',
    title: 'پنل سلامت قلب و متابولیک',
    badge: 'پیشگیری قلبی',
    desc: 'برآورد دقیق ریسک قلبی‌عروقی، مقاومت به انسولین و التهاب عروقی.',
    tests: ['lipid', 'fbs', 'hba1c', 'crp']
  },
  {
    id: 'anemia-panel',
    title: 'پنل تخصصی کم‌خونی و انرژی',
    badge: 'خون‌شناسی',
    desc: 'تفکیک انواع کم‌خونی فقر آهن، کمبود B12 و کم‌خونی‌های التهابی.',
    tests: ['cbc', 'ferritin', 'vitb12', 'esr']
  },
  {
    id: 'renal-liver',
    title: 'پنل پایش کبد و کلیه',
    badge: 'پایش دارویی',
    desc: 'مناسب برای افراد مصرف‌کننده داروهای طولانی‌مدت یا دارای کبد چرب.',
    tests: ['lft', 'creat', 'ua', 'fbs']
  }
];
