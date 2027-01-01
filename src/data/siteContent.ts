export type ServiceIconKey =
  | 'globe'
  | 'qr'
  | 'bag'
  | 'workflow'
  | 'bot'
  | 'fileText';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: ServiceIconKey;
  featured?: boolean;
}

export type ProjectCategory = 'all' | 'qr' | 'website' | 'catalog' | 'automation';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  title: string;
  client: string;
  summary: string;
  fullDescription: string;
  statusLabel: string;
  isLive: boolean;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  year: string;
}

export interface ProcessStep {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const BRAND = {
  faName: 'کلیکچی',
  enName: 'ClickChi',
  domain: 'click-chi.ir',
  domainUrl: 'https://click-chi.ir',
  instagramHandle: '@clickchi.dev',
  instagramUrl: 'https://www.instagram.com/clickchi.dev',
  yasinMenuUrl: 'https://amirkx-rz.github.io/yasin-menu/',
  city: 'تهران',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'خدمات', href: '#services' },
  { label: 'نمونه‌کارها', href: '#portfolio' },
  { label: 'روند کار', href: '#process' },
  { label: 'تعرفه‌ها', href: '#pricing' },
  { label: 'سوالات متداول', href: '#faq' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website',
    index: '۰۱',
    title: 'طراحی سایت کسب‌وکار',
    description:
      'وب‌سایت‌های سریع، کاملاً ریسپانسیو و بهینه برای موبایل که اعتبار برند شما را نشان می‌دهند و بازدیدکننده را به تماس یا سفارش تبدیل می‌کنند.',
    deliverables: ['طراحی اختصاصی و واکنش‌گرا', 'سئوی پایه و سرعت بالا', 'اتصال به اینستاگرام و واتساپ'],
    icon: 'globe',
    featured: true,
  },
  {
    id: 'qr-menu',
    index: '۰۲',
    title: 'منوی QR کافه و رستوران',
    description:
      'منوی دیجیتال تعاملی برای میزهای کافه و رستوران؛ با دسته‌بندی تمیز، عکس‌های اشتهاآور و امکان تغییر لحظه‌ای قیمت‌ها بدون نیاز به چاپ مجدد.',
    deliverables: ['بارگذاری سریع روی موبایل مشتری', 'ویرایش آسان آیتم و قیمت', 'طراحی فایل چاپی QR روی میز'],
    icon: 'qr',
    featured: true,
  },
  {
    id: 'catalog',
    index: '۰۳',
    title: 'کاتالوگ و فروشگاه آنلاین',
    description:
      'نمایش حرفه‌ای محصولات شما با فیلتر، صفحه اختصاصی هر کالا و مسیر ساده برای ثبت سفارش مستقیم بدون سردرگمی در دایرکت.',
    deliverables: ['گالری و دسته‌بندی منظم محصولات', 'جستجو و فیلتر هوشمند', 'فرم سفارش یا لینک پرداخت'],
    icon: 'bag',
  },
  {
    id: 'automation',
    index: '۰۴',
    title: 'اپ و ابزار اتوماسیون',
    description:
      'ابزارهای سبک تحت وب، فرم‌های هوشمند و خودکارسازی کارهای تکراری فروش، نوبت‌دهی و گزارش‌گیری تا زمان تیم شما آزاد شود.',
    deliverables: ['اتصال فرم‌ها به شیت یا پیام‌رسان', 'داشبورد مدیریت ساده', 'حذف خطای ورود دستی اطلاعات'],
    icon: 'workflow',
  },
  {
    id: 'chatbot',
    index: '۰۵',
    title: 'چت‌بات هوش مصنوعی',
    description:
      'پاسخ‌گویی شبانه‌روزی به سوالات پرتکرار مشتریان، معرفی خدمات و جمع‌آوری اطلاعات تماس با لحن دقیق و متناسب با کسب‌وکار شما.',
    deliverables: ['آموزش‌دیده با اطلاعات واقعی شما', 'ارجاع موارد پیچیده به اپراتور', 'کاهش زمان انتظار مشتری'],
    icon: 'bot',
  },
  {
    id: 'docs-translation',
    index: '۰۶',
    title: 'ترجمه و پاورپوینت حرفه‌ای',
    description:
      'طراحی اسلایدهای ارائه و پیچ‌دک استاندارد برای جلسات و دانشگاه، به همراه ترجمه تخصصی کتاب و اسناد با ویرایش و بازخوانی انسانی.',
    deliverables: ['صفحه‌آرایی و طراحی بصری پاورپوینت', 'ترجمه روان فارسی و انگلیسی', 'بازبینی دقیق ویراستار انسانی'],
    icon: 'fileText',
  },
];

export const PORTFOLIO_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'همه پروژه‌ها' },
  { id: 'qr', label: 'منوی QR' },
  { id: 'website', label: 'وب‌سایت' },
  { id: 'catalog', label: 'کاتالوگ' },
  { id: 'automation', label: 'اتوماسیون' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'yasin-king-food',
    category: 'qr',
    categoryLabel: 'منوی QR',
    title: 'منوی دیجیتال فست‌فود یاسین کینگ',
    client: 'Yasin King Food',
    summary:
      'منوی تعاملی و سبک مخصوص اسکن روی میز با دسته‌بندی واضح، جستجوی سریع و تجربه روان روی گوشی‌های موبایل.',
    fullDescription:
      'این منوی QR برای فست‌فود یاسین کینگ با تمرکز بر سرعت باز شدن روی اینترنت موبایل و سهولت انتخاب غذا توسط مشتری طراحی و منتشر شده است. مشتریان با یک اسکن ساده تمام بخش‌های منو را با ظاهر مدرن و خوانا مرور می‌کنند.',
    statusLabel: 'دمو زنده',
    isLive: true,
    liveUrl: BRAND.yasinMenuUrl,
    image: '/src/assets/images/portfolio_yasin_qr_navy_1798711124133.webp',
    imageAlt: 'نمای منوی QR دیجیتال فست‌فود یاسین کینگ روی میز سرمه‌ای با برگر و سیب‌زمینی',
    highlights: [
      'باز شدن سریع و بدون نیاز به نصب اپلیکیشن',
      'چیدمان استاندارد برای صفحه موبایل و تبلت',
      'قابل استفاده روی استند QR تمام میزها و بیوی اینستاگرام',
    ],
    year: '۱۴۰۴',
  },
  {
    id: 'tehran-brand-site',
    category: 'website',
    categoryLabel: 'وب‌سایت',
    title: 'وب‌سایت معرفی کسب‌وکار و خدمات',
    client: 'نمونه مفهومی',
    summary:
      'لندینگ‌پیج و وب‌سایت شرکتی با هویت بصری منسجم، نمایش خدمات، نمونه‌کارها و مسیر مستقیم برای ثبت درخواست مشاوره.',
    fullDescription:
      'طراحی اختصاصی برای کسب‌وکارهای محلی، کلینیک‌ها، دفترهای مهندسی و استودیوها در تهران. تمرکز این طرح بر خوانایی بالا، انتقال حس اعتماد در نگاه اول و هدایت شفاف بازدیدکننده به تماس یا پیام اینستاگرام است.',
    statusLabel: 'نمونه مفهومی',
    isLive: false,
    image: '/src/assets/images/portfolio_website_navy_1798711124417.webp',
    imageAlt: 'نمایش مفهوم طراحی وب‌سایت کسب‌وکار با تم سرمه‌ای و سبز لیمویی روی لپ‌تاپ',
    highlights: [
      'طراحی واکنش‌گرا با تایپوگرافی استاندارد فارسی',
      'ساختار تمیز برای معرفی خدمات و سوالات متداول',
      'آماده برای اتصال دامنه اختصاصی و سئوی محلی تهران',
    ],
    year: '۱۴۰۴',
  },
  {
    id: 'digital-product-catalog',
    category: 'catalog',
    categoryLabel: 'کاتالوگ',
    title: 'کاتالوگ و فروشگاه آنلاین محصولات',
    client: 'نمونه مفهومی',
    summary:
      'ویترین دیجیتال مرتب برای بوتیک‌ها، فروشگاه‌های لوازم آرایشی، عطر و عمده‌فروشان با فیلتر سریع و ثبت سفارش ساده.',
    fullDescription:
      'جایگزین حرفه‌ای برای ارسال فایل‌های سنگین PDF در چت؛ با این کاتالوگ آنلاین، خریدار می‌تواند محصولات را بر اساس دسته‌بندی یا بودجه بررسی کند و جزئیات دقیق را قبل از ثبت سفارش در یک لینک سبک ببیند.',
    statusLabel: 'نمونه مفهومی',
    isLive: false,
    image: '/src/assets/images/portfolio_catalog_navy_1798711124841.webp',
    imageAlt: 'نمایش مفهوم کاتالوگ آنلاین و فروشگاه دیجیتال با تم سرمه‌ای روی تبلت',
    highlights: [
      'نمایش باکیفیت تصاویر محصولات بدون افت سرعت',
      'دسته‌بندی و فیلتر لحظه‌ای برای انتخاب راحت‌تر',
      'اتصال مستقیم سبد انتخاب یا سفارش به پیام‌رسان',
    ],
    year: '۱۴۰۴',
  },
  {
    id: 'smart-order-automation',
    category: 'automation',
    categoryLabel: 'اتوماسیون',
    title: 'اپ سبک و ابزار اتوماسیون سفارش',
    client: 'نمونه مفهومی',
    summary:
      'سامانه جمع‌آوری سفارش، رزرو نوبت و ارسال خودکار گزارش روزانه برای کاهش کار دستی و جلوگیری از جا افتادن پیام مشتری.',
    fullDescription:
      'مناسب کسب‌وکارهایی که روزانه ده‌ها پیام مشابه در اینستاگرام یا پیام‌رسان‌ها دریافت می‌کنند. این ابزار درخواست‌ها را در یک فرم ساختاریافته می‌گیرد، دسته‌بندی می‌کند و گزارش مرتب در اختیار مدیریت می‌گذارد.',
    statusLabel: 'نمونه مفهومی',
    isLive: false,
    image: '/src/assets/images/portfolio_automation_navy_1798711125239.webp',
    imageAlt: 'نمای مفهومی ابزار اتوماسیون و اپلیکیشن مدیریت سفارش با نورپردازی سبز لیمویی',
    highlights: [
      'ثبت دقیق اطلاعات مشتری و سفارش در یک مسیر ثابت',
      'امکان اتصال به گوگل‌شیت، ایمیل یا اعلان فوری',
      'رابط کاربری ساده بدون نیاز به آموزش پیچیده تیم',
    ],
    year: '۱۴۰۴',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-consult',
    index: '۰۱',
    title: 'پیام و مشاوره',
    description:
      'کافیست در دایرکت اینستاگرام نوع کسب‌وکار و نیازتان را بنویسید؛ کوتاه صحبت می‌کنیم، بهترین راهکار را پیشنهاد می‌دهیم و زمان‌بندی دقیق مشخص می‌شود.',
  },
  {
    id: 'step-prototype',
    index: '۰۲',
    title: 'نمونهٔ اولیه',
    description:
      'پیش از نهایی‌سازی، پیش‌نمایش واقعی کار را روی لینک تست بررسی می‌کنید تا ظاهر، رنگ‌بندی و متن‌ها دقیقاً مطابق سلیقه و برند شما تنظیم شود.',
  },
  {
    id: 'step-launch',
    index: '۰۳',
    title: 'تحویل و پشتیبانی',
    description:
      'پروژه کامل روی دامنه یا لینک اختصاصی تحویل داده می‌شود، نحوه مدیریت را توضیح می‌دهیم و پس از راه‌اندازی هم برای اصلاحات و پشتیبانی کنار شما هستیم.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-starter',
    name: 'پایه',
    tagline: 'مناسب شروع سریع حضور آنلاین برای کافه‌ها و کسب‌وکارهای محلی',
    priceLabel: 'تماس بگیرید',
    features: [
      'منوی QR اختصاصی یا لندینگ‌پیج تک‌صفحه‌ای',
      'طراحی کامل واکنش‌گرا مخصوص موبایل',
      'لینک مستقیم به اینستاگرام، لوکیشن و تماس',
      'یک دور بازبینی و تنظیم نهایی قبل از انتشار',
    ],
    ctaLabel: 'استعلام در اینستاگرام',
  },
  {
    id: 'tier-pro',
    name: 'حرفه‌ای',
    tagline: 'انتخاب متداول برای برندهایی که می‌خواهند حرفه‌ای‌تر دیده شوند',
    priceLabel: 'تماس بگیرید',
    features: [
      'وب‌سایت چندبخشی یا کاتالوگ آنلاین محصولات',
      'طراحی بصری اختصاصی منطبق بر هویت برند',
      'سئوی پایه، سرعت بالا و فرم ثبت درخواست',
      'دو دور اصلاحات و پشتیبانی راه‌اندازی',
    ],
    ctaLabel: 'مشاوره و ثبت سفارش',
    highlighted: true,
  },
  {
    id: 'tier-custom',
    name: 'اختصاصی',
    tagline: 'ترکیب طراحی، اتوماسیون، چت‌بات هوش مصنوعی یا سفارش اسناد و ترجمه',
    priceLabel: 'تماس بگیرید',
    features: [
      'ابزار اتوماسیون اختصاصی یا چت‌بات هوشمند',
      'اتصال به سیستم‌های موجود و گزارش‌گیری',
      'ترجمه تخصصی کتاب/سند با ویرایش انسانی و پاورپوینت',
      'زمان‌بندی و پشتیبانی متناسب با حجم پروژه',
    ],
    ctaLabel: 'هماهنگی پروژه اختصاصی',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'زمان تحویل پروژه چقدر است؟',
    answer:
      'بسته به نوع سفارش متفاوت است؛ معمولاً منوی QR و لندینگ‌پیج‌های سبک بین ۲ تا ۵ روز کاری، وب‌سایت کسب‌وکار و کاتالوگ بین ۱ تا ۲ هفته و پروژه‌های اتوماسیون یا چت‌بات با توجه به امکانات در مشاوره اولیه زمان‌بندی دقیق می‌شوند.',
  },
  {
    id: 'faq-pricing',
    question: 'هزینه انجام خدمات چگونه محاسبه می‌شود؟',
    answer:
      'چون هر کسب‌وکار نیاز متفاوتی دارد، قیمت ثابت و از پیش بسته‌بندی‌شده نمی‌گذاریم تا هزینه اضافی پرداخت نکنید. پس از یک گفت‌وگوی کوتاه در اینستاگرام درباره امکانات مورد نیازتان، برآورد شفاف و دقیق اعلام می‌کنیم.',
  },
  {
    id: 'faq-support',
    question: 'بعد از تحویل پروژه پشتیبانی دارید؟',
    answer:
      'بله؛ پس از تحویل نهایی برای اطمینان از عملکرد بدون مشکل، راهنمای استفاده را در اختیار شما می‌گذاریم و در صورت نیاز به رفع اشکال، به‌روزرسانی قیمت‌ها، افزودن بخش جدید یا توسعه آینده همراه شما می‌مانیم.',
  },
  {
    id: 'faq-revisions',
    question: 'امکان ویرایش و اصلاحات روی نمونه اولیه وجود دارد؟',
    answer:
      'حتماً. شما ابتدا نمونه اولیه را بررسی می‌کنید و بازخوردتان را روی متن‌ها، چیدمان و جزئیات بصری می‌دهید تا نسخه نهایی دقیقاً مطابق انتظار شما آماده و منتشر شود.',
  },
];
