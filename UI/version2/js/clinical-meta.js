/* ==========================================================================
   MedLab Clinical Encyclopedia — Dual-Audience (Public & Specialist) Metadata
   ========================================================================== */

const ORGAN_SYSTEMS = [
  {
    id: 'blood',
    name: 'خون و کم‌خونی',
    en: 'Blood & Marrow',
    color: '#DC2626',
    bg: '#FEF2F2',
    categories: ['hematology'],
    desc: 'گلبول‌ها، آهن و انرژی',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <path d="M24 9C24 9 13 21.5 13 29.5C13 35.85 17.92 40 24 40C30.08 40 35 35.85 35 29.5C35 21.5 24 9 24 9Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M19.5 29.5C19.5 32.2 21.4 34.2 24 34.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'heart',
    name: 'قلب و عروق',
    en: 'Heart & Lipids',
    color: '#E11D48',
    bg: '#FFF1F2',
    categories: ['cardiology'],
    desc: 'چربی خون و سلامت قلب',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <path d="M24 37S11 29.2 11 19.8C11 15.3 14.5 12 18.6 12C21.1 12 23.1 13.3 24 15.1C24.9 13.3 26.9 12 29.4 12C33.5 12 37 15.3 37 19.8C37 29.2 24 37 24 37Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M13 24H19L21.5 19.5L24.5 28.5L27 24H35" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'metabolic',
    name: 'قند، کبد و متابولیسم',
    en: 'Metabolic & Liver',
    color: '#0057B8',
    bg: '#EFF6FF',
    categories: ['biochemistry'],
    desc: 'قند خون، کبد و کلیه',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <path d="M13 28C13 19.5 18 14 27 14C33 14 36 17.2 36 21.5C36 26.5 31.5 28.5 26 29.2C22 29.7 19.5 33.5 16.5 33.5C14.2 33.5 13 31.5 13 28Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M21 20C23.5 20.5 26 22 27.5 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'hormone',
    name: 'تیروئید و هورمون',
    en: 'Thyroid & Hormones',
    color: '#7C3AED',
    bg: '#F5F3FF',
    categories: ['endocrinology'],
    desc: 'تیروئید، استرس و غدد',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <path d="M24 22C21.5 16 14 13.5 12.5 19.5C11 25.5 15 33 20 33C22 33 23.5 31 24 28.5C24.5 31 26 33 28 33C33 33 37 25.5 35.5 19.5C34 13.5 26.5 16 24 22Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
      <line x1="24" y1="11" x2="24" y2="37" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'vitamins',
    name: 'ویتامین و استخوان',
    en: 'Vitamins & Bone',
    color: '#D97706',
    bg: '#FFFBEB',
    categories: ['vitamins'],
    desc: 'ویتامین D، B12 و انرژی',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <circle cx="24" cy="24" r="7.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2.3"/>
      <path d="M24 10V13M24 35V38M10 24H13M35 24H38M14.1 14.1L16.3 16.3M31.7 31.7L33.9 33.9M33.9 14.1L31.7 16.3M16.3 31.7L14.1 33.9" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'immune',
    name: 'ایمنی و التهاب',
    en: 'Immunity',
    color: '#0D9488',
    bg: '#F0FDFA',
    categories: ['immunology'],
    desc: 'التهاب، روماتیسم و عفونت',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <path d="M24 10L35 14.5V23.5C35 30.8 30.2 36.4 24 38.5C17.8 36.4 13 30.8 13 23.5V14.5L24 10Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M19.5 24.5L22.5 27.5L29 20.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'kidney',
    name: 'کلیه و مجاری ادرار',
    en: 'Kidney & Urinary',
    color: '#0284C7',
    bg: '#F0F9FF',
    categories: ['urinalysis'],
    desc: 'سلامت ادرار و کلیه',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <path d="M18 14C13.5 14 11 18.5 11 23.5C11 28.5 14 33 18 33C20.5 33 22 30.5 21 27.5C20 25 20 22 21 19.5C22 16.5 20.5 14 18 14Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.2"/>
      <path d="M30 14C34.5 14 37 18.5 37 23.5C37 28.5 34 33 30 33C27.5 33 26 30.5 27 27.5C28 25 28 22 27 19.5C26 16.5 27.5 14 30 14Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.2"/>
    </svg>`
  },
  {
    id: 'clot',
    name: 'انعقاد خون',
    en: 'Coagulation',
    color: '#4F46E5',
    bg: '#EEF2FF',
    categories: ['coagulation'],
    desc: 'رقیق‌کننده‌ها و جراحی',
    svg: `<svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="21" fill="currentColor" fill-opacity="0.1"/>
      <circle cx="24" cy="24" r="12" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.3"/>
      <path d="M24 17V24L29 27" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  }
];

const TEST_AUDIENCE_META = {
  cbc: {
    public: {
      simpleDesc: 'تصویر کلی از وضعیت سلول‌های خون شما؛ نشان می‌دهد آیا کم‌خونی دارید، بدن درگیر عفونت است یا خیر و پلاکت‌ها برای بند آمدن خون کافی‌اند.',
      whenToSeeDoctor: 'اگر هموگلوبین خیلی پایین باشد و علائمی مثل تنگی نفس، رنگ‌پریدگی شدید، سرگیجه یا کبودی‌های بی‌دلیل دارید، سریعاً به پزشک مراجعه کنید.',
      lifestyleTip: 'مصرف متعادل منابع آهن (گوشت، عدس، اسفناج) همراه با ویتامین C جذب آهن را افزایش می‌دهد.'
    },
    pro: {
      loinc: '58410-2',
      cpt: '85025',
      criticalLow: 'Hb < 7.0 g/dL | PLT < 20 ×10³/µL | WBC < 1.5',
      criticalHigh: 'Hb > 20.0 g/dL | WBC > 50 ×10³/µL',
      interferences: 'لخته جزئی در نمونه EDTA (کاهش کاذب PLT)، لیپمی شدید (افزایش کاذب Hb)، آگلوتینین سرد (افزایش کاذب MCV).',
      reflex: 'در Hb پایین و MCV < 80: بررسی فریتین، آهن، TIBC و الکتروفورز هموگلوبین؛ در PLT پایین: بررسی لام خون محیطی (PBS) جهت رد Pseudothrombocytopenia.',
      siConvert: { unit: 'g/L', factor: 10, decimals: 0 }
    }
  },
  fbs: {
    public: {
      simpleDesc: 'میزان قند خون شما پس از یک شب ناشتایی را اندازه می‌گیرد تا مشخص شود بدن چگونه قند را کنترل می‌کند و آیا در معرض دیابت هستید یا نه.',
      whenToSeeDoctor: 'قند ناشتای بالای ۱۲۶ (یا زیر ۷۰ همراه با لرزش، تعریق و تپش قلب) نیازمند بررسی پزشکی است.',
      lifestyleTip: 'پیاده‌روی ۳۰ دقیقه‌ای روزانه و کاهش نوشیدنی‌های شیرین تأثیر مستقیمی بر کاهش قند ناشتا دارد.'
    },
    pro: {
      loinc: '1558-6',
      cpt: '82947',
      criticalLow: '< 50 mg/dL (2.8 mmol/L)',
      criticalHigh: '> 400 mg/dL (22.2 mmol/L)',
      interferences: 'تأخیر در جداسازی سرم از سلول‌ها موجب گلیکولیز (افت ۵-۷٪ در ساعت) می‌شود. همولیز شدید و استرس حاد.',
      reflex: 'در مقادیر ۱۰۰-۱۲۵: درخواست HbA1c یا OGTT دو ساعته؛ در > 126: تکرار در نوبت دوم جهت تأیید تشخیص دیابت (ADA Criteria).',
      siConvert: { unit: 'mmol/L', factor: 0.0555, decimals: 2 }
    }
  },
  hba1c: {
    public: {
      simpleDesc: 'میانگین قند خون شما در ۲ تا ۳ ماه گذشته را نشان می‌دهد؛ برخلاف قند ناشتا با یک وعده غذایی روز قبل تغییر نمی‌کند.',
      whenToSeeDoctor: 'عدد بالای ۶.۵٪ نشانه دیابت و ۵.۷ تا ۶.۴٪ نشانه پیش‌دیابت است و نیاز به برنامه‌ریزی با پزشک دارد.',
      lifestyleTip: 'تغییر سبک زندگی و رژیم غذایی کم‌کربوهیدرات ظرف ۳ ماه اثر خود را به وضوح روی HbA1c نشان می‌دهد.'
    },
    pro: {
      loinc: '4548-4',
      cpt: '83036',
      criticalLow: 'ندارد (در هیپوگلیسمی مکرر پایش شود)',
      criticalHigh: '> 10.0 % (کنترل بسیار ضعیف / ریسک DKA)',
      interferences: 'هموگلوبینوپاتی‌ها (تالاسمی، HbS)، آنمی همولیتیک، خون‌ریزی اخیر یا تزریق خون (کاهش کاذب عمر RBC).',
      reflex: 'در صورت تداخل هموگلوبینوپاتی یا CKD پیشرفته: جایگزینی با Fructosamine یا Glycated Albumin.',
      siConvert: { unit: 'mmol/mol (IFCC)', formula: (v) => ((v - 2.15) * 10.929).toFixed(0), reverse: (v) => (v / 10.929 + 2.15).toFixed(1) }
    }
  },
  tsh: {
    public: {
      simpleDesc: 'مهم‌ترین آزمایش برای بررسی عملکرد غده تیروئید؛ مشخص می‌کند سوخت‌وساز بدن شما کند (کم‌کار) یا تند (پرکار) شده است.',
      whenToSeeDoctor: 'اگر همراه با TSH غیرطبیعی دچار خستگی شدید، تپش قلب، ریزش مو یا تغییر وزن ناگهانی هستید به پزشک مراجعه کنید.',
      lifestyleTip: 'اگر قرص لووتیروکسین مصرف می‌کنید، صبح ناشتا و حداقل ۳۰ دقیقه پیش از صبحانه بخورید و مکمل بیوتین را ۴۸ ساعت قبل از آزمایش قطع کنید.'
    },
    pro: {
      loinc: '3016-3',
      cpt: '84443',
      criticalLow: '< 0.05 mIU/L (خطر طوفان تیروئیدی در صورت علامت‌دار بودن)',
      criticalHigh: '> 50 mIU/L (ریسک میگزدم)',
      interferences: 'مکمل بیوتین (دوز بالا در روش‌های استرپت‌آویدین)، آنتی‌بادی‌های هتروفیل، ریتم شبانه‌روزی و بیماری غیرتیروئیدی حاد (NTI).',
      reflex: 'در TSH بالا: درخواست Free T4 و Anti-TPO؛ در TSH سرکوب‌شده: درخواست Free T4 و Free T3 و در صورت نیاز TRAb.',
      siConvert: null
    }
  },
  lipid: {
    public: {
      simpleDesc: 'میزان چربی‌های خون شامل کلسترول بد (LDL)، کلسترول خوب (HDL) و تری‌گلیسرید را بررسی می‌کند تا سلامت رگ‌ها و قلب ارزیابی شود.',
      whenToSeeDoctor: 'بالا بودن مداوم LDL یا تری‌گلیسرید (به‌خصوص با سابقه خانوادگی بیماری قلبی) نیازمند مشاوره پزشکی است.',
      lifestyleTip: 'کاهش چربی‌های اشباع، مصرف روغن زیتون، ماهی و ورزش هوازی به افزایش HDL و کاهش LDL کمک می‌کند.'
    },
    pro: {
      loinc: '13457-7',
      cpt: '80061',
      criticalLow: 'ندارد',
      criticalHigh: 'TG > 500 mg/dL (ریسک پانکراتیت حاد) | LDL > 190 mg/dL',
      interferences: 'عدم ناشتایی (افزایش کاذب TG و خطا در فرمول Friedewald برای LDL)، همولیز و لیپمی شدید.',
      reflex: 'در TG > 400 mg/dL: استفاده از Direct LDL به‌جای محاسباتی؛ در ریسک مرزی قلبی: بررسی ApoB و Lp(a).',
      siConvert: { unit: 'mmol/L', factor: 0.02586, decimals: 2 }
    }
  },
  vitd: {
    public: {
      simpleDesc: 'ذخیره ویتامین D بدن را نشان می‌دهد که برای استحکام استخوان‌ها، عملکرد سیستم ایمنی و شادابی عضلات ضروری است.',
      whenToSeeDoctor: 'کمبود شدید (زیر ۲۰) یا مصرف خودسرانه دوزهای بالا (بالای ۱۰۰) باید زیر نظر پزشک تنظیم شود.',
      lifestyleTip: 'دریافت نور ملایم خورشید و مصرف مکمل ویتامین D همراه با وعده غذایی حاوی چربی سالم جذب آن را بهتر می‌کند.'
    },
    pro: {
      loinc: '1989-3',
      cpt: '82306',
      criticalLow: '< 10 ng/mL (کمبود شدید / ریسک استئومالاسی)',
      criticalHigh: '> 150 ng/mL (مسمومیت ویتامین D / هیپرکلسمی)',
      interferences: 'واکنش متقاطع با 3-epi-25(OH)D3 در برخی ایمونواسی‌ها؛ استاندارد طلایی LC-MS/MS است.',
      reflex: 'در مقادیر < 15 یا > 100: بررسی همزمان کلسیم سرم، فسفر، PTH و آلکالن فسفاتاز.',
      siConvert: { unit: 'nmol/L', factor: 2.496, decimals: 1 }
    }
  },
  ferritin: {
    public: {
      simpleDesc: 'دقیق‌ترین شاخص برای سنجش «انبار ذخیره آهن» بدن؛ حتی قبل از اینکه کم‌خونی در CBC مشخص شود، کمبود آهن را نشان می‌دهد.',
      whenToSeeDoctor: 'فریتین پایین با ریزش مو و خستگی شدید، یا فریتین خیلی بالا (بالای ۵۰۰) نیازمند پیگیری تخصصی است.',
      lifestyleTip: 'از نوشیدن چای و قهوه بلافاصله پس از وعده غذایی یا قرص آهن خودداری کنید (حداقل ۱ ساعت فاصله).'
    },
    pro: {
      loinc: '2276-4',
      cpt: '82728',
      criticalLow: '< 10 ng/mL (تخلیه کامل ذخایر آهن)',
      criticalHigh: '> 1000 ng/mL (هموکروماتوز، التهاب شدید یا بدخیمی)',
      interferences: 'فریتین یک پروتئین فاز حاد است؛ در التهاب، عفونت یا بیماری کبدی می‌تواند به صورت کاذب نرمال یا بالا باشد.',
      reflex: 'بررسی همزمان CRP، Iron و TIBC (درصد اشباع ترانسفرین) برای افتراق فقر آهن در حضور التهاب.',
      siConvert: { unit: 'pmol/L', factor: 2.247, decimals: 1 }
    }
  },
  lft: {
    public: {
      simpleDesc: 'سلامت سلول‌های کبد را با اندازه‌گیری آنزیم‌های کبدی (مثل ALT و AST) بررسی می‌کند؛ برای تشخیص کبد چرب و عوارض دارویی کاربرد دارد.',
      whenToSeeDoctor: 'افزایش قابل توجه آنزیم‌های کبدی به‌ویژه همراه با زردی پوست/چشم، ادرار تیره یا درد سمت راست شکم نیاز به ویزیت سریع دارد.',
      lifestyleTip: 'کاهش وزن تدریجی، پرهیز از الکل و خودداری از مصرف خودسرانه مسکن‌ها بهترین محافظت از کبد است.'
    },
    pro: {
      loinc: '1742-6',
      cpt: '80076',
      criticalLow: 'ندارد',
      criticalHigh: 'ALT/AST > 500 U/L (آسیب حاد هپاتوسلولار / مسمومیت دارویی)',
      interferences: 'همولیز (افزایش کاذب AST به دلیل آزادسازی از RBC)، ورزش سنگین اخیر و آسیب عضلانی (CK بالا).',
      reflex: 'در الگوی هپاتوسلولار: HBsAg، Anti-HCV، سونوگرافی کبد؛ در الگوی کلستاتیک (ALP بالا): درخواست GGT و بیلی‌روبین مستقیم.',
      siConvert: { unit: 'µkat/L', factor: 0.0167, decimals: 2 }
    }
  },
  creat: {
    public: {
      simpleDesc: 'نشان می‌دهد کلیه‌های شما چقدر خوب مواد زائد را از خون تصفیه می‌کنند؛ یکی از مهم‌ترین شاخص‌های سلامت کلیه است.',
      whenToSeeDoctor: 'افزایش کراتینین همراه با تورم پاها، کاهش حجم ادرار یا فشار خون بالا باید فوراً توسط پزشک بررسی شود.',
      lifestyleTip: 'نوشیدن آب کافی و پرهیز از مصرف بی‌رویه مسکن‌های ضدالتهابی (مثل ایبوپروفن و دیکلوفناک) از کلیه‌ها محافظت می‌کند.'
    },
    pro: {
      loinc: '2160-0',
      cpt: '82565',
      criticalLow: 'ندارد',
      criticalHigh: '> 5.0 mg/dL (نارسایی حاد یا پیشرفته کلیوی)',
      interferences: 'روش Jaffe تحت تأثیر کتون‌ها، سفالوسپورین‌ها و بیلی‌روبین بالا قرار می‌گیرد (روش آنزیمی دقیق‌تر است). مکمل کراتین ورزشی.',
      reflex: 'محاسبه خودکار eGFR (فرمول CKD-EPI 2021)؛ در eGFR < 60: بررسی نسبت آلبومین به کراتینین ادرار (uACR) و سیستاتین C.',
      siConvert: { unit: 'µmol/L', factor: 88.4, decimals: 0 }
    }
  },
  crp: {
    public: {
      simpleDesc: 'شاخص حساس وجود التهاب یا عفونت در بدن است؛ بالا بودن آن مثل «چراغ هشدار» نشان می‌دهد جایی در بدن درگیر التهاب است.',
      whenToSeeDoctor: 'CRP بالا همراه با تب، درد قفسه سینه، تنگی نفس یا تورم مفاصل نیازمند معاینه سریع پزشک است.',
      lifestyleTip: 'کنترل استرس، خواب کافی و رژیم غذایی ضدالتهابی (ماهی، سبزیجات، مغزها) به کاهش التهاب مزمن کمک می‌کند.'
    },
    pro: {
      loinc: '1988-5',
      cpt: '86140',
      criticalLow: 'ندارد',
      criticalHigh: '> 100 mg/L (عفونت باکتریایی شدید، سپسیس یا ترومای وسیع)',
      interferences: 'لیپمی شدید در ایمونوتوربیدیمتری؛ فاکتور روماتوئید بسیار بالا.',
      reflex: 'در شک به سپسیس: پروکلسی‌تونین (PCT) و کشت خون؛ برای ارزیابی ریسک قلبی: درخواست hs-CRP در وضعیت غیرالتهابی.',
      siConvert: { unit: 'nmol/L', factor: 9.524, decimals: 1 }
    }
  },
  vitb12: {
    public: {
      simpleDesc: 'ویتامین کلیدی برای سلامت اعصاب، حافظه و خون‌سازی؛ کمبود آن می‌تواند باعث گزگز دست و پا، خستگی و فراموشی شود.',
      whenToSeeDoctor: 'اگر عدد زیر ۲۰۰ است و احساس بی‌حسی/گزگز اندام یا ضعف حافظه دارید، درمان تزریقی یا خوراکی زیر نظر پزشک ضروری است.',
      lifestyleTip: 'گیاه‌خواران و مصرف‌کنندگان طولانی‌مدت متفورمین یا امپرازول بهتر است سالانه سطح B12 خود را چک کنند.'
    },
    pro: {
      loinc: '2132-9',
      cpt: '82607',
      criticalLow: '< 150 pg/mL (کمبود قطعی / خطر نوروپاتی)',
      criticalHigh: '> 1500 pg/mL (مصرف مکمل یا بررسی اختلالات میلوپرولیفراتیو)',
      interferences: 'مصرف اخیر مکمل B12 یا دوز بالای بیوتین؛ آنتی‌بادی ضد فاکتور داخلی در برخی ایمونواسی‌ها.',
      reflex: 'در محدوده مرزی ۲۰۰-۳۵۰ pg/mL: اندازه‌گیری اسید متیل‌مالونیک (MMA) و هموسیستئین برای تأیید کمبود بافتی.',
      siConvert: { unit: 'pmol/L', factor: 0.7378, decimals: 0 }
    }
  },
  esr: {
    public: {
      simpleDesc: 'سرعت ته‌نشین شدن گلبول‌های قرمز در لوله آزمایش را می‌سنجد؛ وقتی التهاب مزمن در بدن باشد، این سرعت بیشتر می‌شود.',
      whenToSeeDoctor: 'ESR بالا به تنهایی بیماری خاصی را مشخص نمی‌کند و باید همراه با علائم شما توسط پزشک تفسیر شود.',
      lifestyleTip: 'در دوران بارداری، افزایش سن یا کم‌خونی ممکن است ESR به طور طبیعی کمی بالاتر باشد.'
    },
    pro: {
      loinc: '4537-7',
      cpt: '85652',
      criticalLow: 'ندارد',
      criticalHigh: '> 100 mm/hr (آرتریت تمپورال، مولتیپل میلوما، عفونت عمقی)',
      interferences: 'تأخیر > ۲ ساعت در انجام تست، لرزش یا کج بودن پیپت، آنمی شدید (افزایش کاذب)، پلی‌سیتمی و سلول داسی‌شکل (کاهش کاذب).',
      reflex: 'بررسی همزمان CRP و CBC؛ در ESR > 100 بدون عفونت آشکار: الکتروفورز پروتئین سرم (SPEP).',
      siConvert: null
    }
  },
  trop: {
    public: {
      simpleDesc: 'حساس‌ترین آزمایش اورژانسی برای تشخیص آسیب به عضله قلب (سکته قلبی)؛ هنگام درد قفسه سینه انجام می‌شود.',
      whenToSeeDoctor: 'درد یا فشار قفسه سینه، تنگی نفس یا تعریق سرد وضعیت اورژانسی است — بدون معطلی با اورژانس ۱۱۵ تماس بگیرید.',
      lifestyleTip: 'این آزمایش معمولاً در بیمارستان و در دو نوبت با فاصله ۱ تا ۳ ساعت برای اطمینان کامل تکرار می‌شود.'
    },
    pro: {
      loinc: '89579-7',
      cpt: '84484',
      criticalLow: 'ندارد',
      criticalHigh: '> 52 ng/L (یا Δ تغییر معنادار سریالی — الگوریتم ESC 0/1h)',
      interferences: 'همولیز شدید (کاهش یا تداخل بسته به پلتفرم)، ماکروتروپونین، بیوتین بالا و نارسایی مزمن کلیه (افزایش پایه پایدار).',
      reflex: 'تکرار سریالی (0h / 1h / 3h) به همراه ECG دوازده‌لیده جهت افتراق آسیب حاد میوکارد از مزمن.',
      siConvert: null
    }
  },
  cortisol: {
    public: {
      simpleDesc: 'میزان «هورمون استرس و انرژی» تولیدشده توسط غده فوق‌کلیه را می‌سنجد؛ مقدار آن صبح زود بیشترین و شب کمترین است.',
      whenToSeeDoctor: 'تغییرات غیرعادی وزن، فشار خون مقاوم، ضعف شدید عضلانی یا تیرگی غیرطبیعی پوست نیازمند بررسی متخصص غدد است.',
      lifestyleTip: 'ساعت دقیق خون‌گیری (۸ صبح) و آرامش ۱۵ دقیقه‌ای قبل از نمونه‌گیری روی دقت نتیجه بسیار مؤثر است.'
    },
    pro: {
      loinc: '2143-6',
      cpt: '82533',
      criticalLow: '< 3 µg/dL در ۸ صبح (شک به نارسایی آدرنال / بحران آدیسون)',
      criticalHigh: '> 40 µg/dL (ارزیابی سندرم کوشینگ یا استرس شدید)',
      interferences: 'مصرف کورتیکواستروئیدها (پردنیزولون واکنش متقاطع دارد)، قرص‌های استروژن/بارداری (افزایش CBG و کورتیزول توتال).',
      reflex: 'در شک به کم‌کاری: تست تحریک ACTH (Cosyntropin)؛ در شک به پرکاری: تست سرکوب با ۱mg دگزامتازون یا کورتیزول بزاق نیمه‌شب.',
      siConvert: { unit: 'nmol/L', factor: 27.59, decimals: 0 }
    }
  },
  prolactin: {
    public: {
      simpleDesc: 'هورمونی که از غده هیپوفیز ترشح می‌شود و در سلامت باروری، نظم قاعدگی و شیردهی نقش اصلی دارد.',
      whenToSeeDoctor: 'نامنظمی پریود، ترشح غیرطبیعی از سینه، سردرد یا اختلال دید همراه با پرولاکتین بالا باید توسط پزشک بررسی شود.',
      lifestyleTip: 'خواب کافی شب قبل، بیداری حداقل ۲ ساعت قبل از خون‌گیری و نداشتن استرس از بالا رفتن کاذب پرولاکتین جلوگیری می‌کند.'
    },
    pro: {
      loinc: '2842-3',
      cpt: '84146',
      criticalLow: 'ندارد',
      criticalHigh: '> 200 ng/mL (احتمال قوی پرولاکتینوما)',
      interferences: 'اثر Hook در تومورهای بسیار بزرگ (نیاز به رقت‌سازی سرم)، حضور ماکروپرولاکتین (افزایش کاذب بدون علامت)، داروهای آنتی‌سایکوتیک و متوکلوپرامید.',
      reflex: 'در پرولاکتین بالای بدون علامت: تست رسوب با PEG جهت رد Macroprolactinemia؛ بررسی TSH و بتا-hCG.',
      siConvert: { unit: 'mIU/L', factor: 21.2, decimals: 0 }
    }
  },
  rf: {
    public: {
      simpleDesc: 'آنتی‌بادی خاصی را در خون بررسی می‌کند که معمولاً در بیماری روماتیسم مفصلی (آرتریت روماتوئید) افزایش می‌یابد.',
      whenToSeeDoctor: 'درد و خشکی صبحگاهی مفاصل دست و پا (بیش از ۳۰ دقیقه) با یا بدون RF مثبت نیازمند معاینه روماتولوژیست است.',
      lifestyleTip: 'مثبت شدن خفیف RF در افراد سالم به‌ویژه سالمندان هم ممکن است رخ دهد و به تنهایی به معنای روماتیسم نیست.'
    },
    pro: {
      loinc: '11572-5',
      cpt: '86431',
      criticalLow: 'ندارد',
      criticalHigh: '> 100 IU/mL (تیتر بالا — پیش‌آگهی شدیدتر در RA)',
      interferences: 'کرایوگلوبولین‌ها، لیپمی شدید و عفونت‌های مزمن (مثل هپاتیت C که می‌تواند RF مثبت کاذب دهد).',
      reflex: 'درخواست همزمان Anti-CCP (اختصاصیت > 95% برای RA)، ESR و CRP.',
      siConvert: null
    }
  },
  ua: {
    public: {
      simpleDesc: 'بررسی ساده و بدون درد ادرار برای تشخیص عفونت ادراری، سنگ کلیه، دفع پروتئین یا قند و وضعیت کلی آب بدن.',
      whenToSeeDoctor: 'سوزش ادرار، تکرر ادرار، درد پهلو، تب یا تغییر رنگ ادرار به قرمز/قهوه‌ای باید سریعاً بررسی شود.',
      lifestyleTip: 'بخش ابتدایی ادرار را دور بریزید و «نمونه میان‌جریان» را در ظرف استریل جمع‌آوری کنید تا آلودگی ایجاد نشود.'
    },
    pro: {
      loinc: '24356-8',
      cpt: '81001',
      criticalLow: 'ندارد',
      criticalHigh: 'کتون +++ همراه گلوکز +++ | هماتوری ماکروسکوپیک | باکتریوری شدید',
      interferences: 'ویتامین C بالا (منفی کاذب گلوکز و خون)، تأخیر > ۲ ساعت در دمای اتاق (رشد باکتری و تخریب کست‌ها)، آلودگی با ترشحات.',
      reflex: 'در صورت مثبت شدن لکوسیت استراز، نیتریت یا WBC > 5/HPF: انجام کشت ادرار (Urine Culture) و آنتی‌بیوگرام.',
      siConvert: null
    }
  },
  ptinr: {
    public: {
      simpleDesc: 'سرعت لخته شدن خون را می‌سنجد؛ به‌ویژه برای افرادی که داروی رقیق‌کننده وارفارین می‌خورند بسیار حیاتی است.',
      whenToSeeDoctor: 'INR بالای ۴ یا بروز خون‌ریزی غیرعادی (لثه، بینی، کبودی وسیع یا ادرار خونی) نیازمند تماس فوری با پزشک است.',
      lifestyleTip: 'اگر وارفارین مصرف می‌کنید، میزان سبزیجات برگ‌سبز (اسفناج، کاهو، کلم) را در رژیم خود ثابت نگه دارید.'
    },
    pro: {
      loinc: '6301-6',
      cpt: '85610',
      criticalLow: 'INR < 1.5 در دریچه مکانیکی (خطر ترومبوز)',
      criticalHigh: 'INR > 5.0 (ریسک بالای خون‌ریزی خودبه‌خودی)',
      interferences: 'پر نشدن دقیق لوله آبی تا خط نشانه (بهم خوردن نسبت ۹:۱ خون به سیترات)، هماتوکریت > 55%، همولیز و لخته جزئی.',
      reflex: 'در طولانی شدن غیرمنتظره PT: انجام Mixing Study (1:1) برای افتراق کمبود فاکتور از مهارکننده (Inhibitor) و بررسی PTT.',
      siConvert: null
    }
  }
};
