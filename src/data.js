// All numbers and lists used by the case study, kept in one place.

export const RESULTS_URL = 'https://tapsi-market.vercel.app/admin';

export const competitors = {
  headers: ['شاخص', 'تپسی مارکت', 'اسنپ مارکت', 'سایر'],
  rows: [
    ['مدل کسب‌وکار', 'Aggregator + اکوسیستم تپسی', 'قوی در Aggregator و پوشش', 'متنوع'],
    ['نقطه قوت اصلی', 'یکپارچگی با سوپراپ تپسی', 'پوشش گسترده + خرید راحت', 'قیمت یا تخصص'],
    ['نقطه ضعف اصلی کاربران', 'تأخیر، موجودی، سبد حجیم، نبود خرید راحت', 'گاهی قیمت و UX', 'پوشش محدودتر'],
    ['ساخت سبد قبل از انتخاب فروشگاه', 'ندارد', 'دارد (خرید راحت)', 'متغیر'],
    ['سهم به‌عنوان اپ اصلی (نمونه)', '۱۴٪', '۷۲٪', '—'],
  ],
};

export const charts = {
  age: [
    { label: '۲۵–۳۴ سال', value: 35, color: 'primary' },
    { label: '۳۵–۴۴ سال', value: 35, color: 'primary' },
    { label: 'زیر ۲۵ سال', value: 26, color: 'muted' },
  ],
  satisfaction: [
    { label: 'ناراضی', value: 45, color: 'danger' },
    { label: 'متوسط', value: 33, color: 'warning' },
    { label: 'راضی / خیلی راضی', value: 15, color: 'success' },
  ],
  etaMatch: [
    { label: 'گاهی تأخیر', value: 39, color: 'danger' },
    { label: 'اغلب/همیشه تأخیر', value: 39, color: 'danger' },
    { label: 'بیشتر اوقات مطابقت', value: 21, color: 'success' },
  ],
  carCourierImpact: [
    { label: 'تأثیر خیلی زیاد پیک ماشینی', value: 42, color: 'success' },
    { label: 'تأثیر زیاد', value: 35, color: 'success' },
    { label: 'تأثیر متوسط', value: 19, color: 'muted' },
  ],
  easyBuyLikelihood: [
    { label: 'احتمال خیلی زیاد استفاده بیشتر', value: 49, color: 'success' },
    { label: 'احتمال زیاد', value: 35, color: 'success' },
  ],
  etaTrust: [
    { label: 'تأثیر خیلی زیاد روی اعتماد', value: 37, color: 'success' },
    { label: 'تأثیر زیاد', value: 35, color: 'success' },
    { label: 'تأثیر متوسط', value: 26, color: 'muted' },
  ],
  choiceFactors: [
    { label: 'سرعت و اعتماد تحویل', value: 51, color: 'navy' },
    { label: 'راحتی و UX', value: 23, color: 'navy' },
    { label: 'تنوع و موجودی', value: 14, color: 'navy' },
    { label: 'قیمت', value: 12, color: 'navy' },
  ],
};

export const screenshots = {
  tapsi: [
    { src: '/images/photo-1.jpg', alt: 'تپسی ۱' },
    { src: '/images/photo-2.jpg', alt: 'تپسی ۲' },
  ],
  snapp: [
    { src: '/images/photo-5.jpg', alt: 'اسنپ ۱' },
    { src: '/images/photo-6.jpg', alt: 'اسنپ ۲' },
  ],
};

export const priorities = [
  {
    title: 'اولویت ۱ — تخصیص هوشمند پیک ماشینی برای سفارش حجیم',
    evidence: '۶۳٪ تجربه مشکل · ۷۷٪ تأثیر مثبت بالا',
    solution: [
      'تعریف آستانه حجم/وزن/تعداد اقلام',
      'تخصیص خودکار پیک ماشینی برای سفارش‌های بالای آستانه',
      'شفافیت قبل از پرداخت درباره نوع وسیله ارسال',
      'امکان لغو و پیگیری شفاف برای سفارش‌های گیرکرده',
    ],
    impact: 'جلوگیری از یکی از مخرب‌ترین سناریوهای نابودی اعتماد.',
  },
  {
    title: 'اولویت ۲ — قابلیت خرید راحت (سبد کالا-محور)',
    evidence: '۷۳٪ جریان فعلی آزاردهنده · ۸۴٪ احتمال استفاده بیشتر',
    solution: [
      'امکان ساخت سبد قبل از انتخاب فروشگاه',
      'پیشنهاد فروشگاه‌ها بر اساس بیشترین تطابق موجودی',
      'نمایش شفاف کالاهای ناموجود + پیشنهاد جایگزین',
    ],
    impact: 'کاهش اصطکاک، افزایش نرخ تکمیل سفارش، رقابت مستقیم با نقطه قوت اسنپ.',
  },
  {
    title: 'اولویت ۳ — ETA صادقانه + جبران خودکار',
    evidence: '۷۸٪ مشکل تأخیر · ۷۲٪ تأثیر مثبت روی اعتماد · تحویل به‌موقع عامل اول وفاداری (۶۳٪)',
    solution: [
      'نمایش زمان تحویل محافظه‌کارانه و واقعی‌تر',
      'جبران خودکار کوچک در صورت تخطی از بازه',
      'نمایش مرحله‌به‌مرحله و شفاف وضعیت سفارش',
    ],
    impact: 'بازسازی حس قابل‌اعتماد بودن برند.',
  },
];

const high = (text) => ({ text, className: 'priority-high' });

export const priorityTable = {
  headers: ['اولویت', 'راه‌حل', 'شواهد کلیدی', 'تأثیر', 'سختی'],
  rows: [
    [high('۱'), 'پیک ماشینی هوشمند', '۶۳٪ تجربه مشکل · ۷۷٪ تأثیر مثبت', high('خیلی بالا'), 'متوسط'],
    [high('۲'), 'خرید راحت', '۷۳٪ آزاردهنده · ۸۴٪ احتمال استفاده بیشتر', high('بالا'), 'متوسط تا بالا'],
    [high('۳'), 'ETA صادقانه + جبران', '۷۸٪ مشکل تأخیر · ۷۲٪ تأثیر مثبت', high('بالا'), 'متوسط'],
  ],
};

export const references = [
  {
    title: 'الف) منابع رسمی',
    links: [
      { href: 'https://tapsi.markets/', label: 'tapsi.markets' },
      {
        href: 'https://blog.tapsi.ir/guide-to-online-shopping-with-the-voucher-kalabarg-on-tapsi-market',
        label: 'راهنمای خرید آنلاین با کالابرگ در تپسی مارکت – blog.tapsi.ir',
      },
      { href: 'https://tapsi.ir/', label: 'tapsi.ir' },
      { href: 'https://cafebazaar.ir/app/taxi.tap30.passenger', label: 'صفحه اپ تپسی در کافه‌بازار' },
      { href: 'https://fa.wikipedia.org/wiki/%D8%AA%D9%BE%D8%B3%DB%8C', label: 'صفحه ویکی‌پدیای تپسی' },
    ],
  },
  {
    title: 'ب) اخبار و گزارش‌های تحلیلی',
    links: [
      {
        href: 'https://www.zoomit.ir/tech-iran/472059-tapsi-unveils-new-brand-identity-with-a-new-logo-and-slogan',
        label: 'تپسی هویت بصری جدید خود را رونمایی کرد – زومیت',
      },
      { href: 'https://startup360.ir/tapsi-rebranding-one-app-tapsi-card', label: 'ریبرندینگ تپسی و تپسی‌کارت – استارتاپ ۳۶۰' },
      { href: 'https://digiato.global/news/tapsi-rebrand-rides-food-groceries', label: 'ریبرند تپسی: سفر، غذا و سوپرمارکت – دیجیاتو' },
      { href: 'https://www.sedayebourse.ir/news/509954', label: 'گزارش صدای بورس' },
      { href: 'https://www.zoomit.ir/tech-iran/424215-tapsi-super-application-launch', label: 'راه‌اندازی سوپراپلیکیشن تپسی – زومیت' },
      { href: 'https://www.imarketor.com/interview/tapsi-bahamsafar-campaign-2', label: 'کمپین باهم‌سفر تپسی – آی‌مارکتور' },
    ],
  },
  {
    title: 'ج) منابع رقبا',
    links: [
      { href: 'https://www.zoomit.ir/iran-news/472127-snapp-market-record-daily-orders', label: 'رکورد سفارش روزانه اسنپ مارکت – زومیت' },
      {
        href: 'https://digiato.com/iran-technology-news/snappasmarkets-competition-with-the-second-largest-player-in-the-market',
        label: 'رقابت اسنپ مارکت با بازیگر دوم بازار – دیجیاتو',
      },
      { href: 'https://www.zoomon.ir/digital-economy/10211-iran-ecommerce-user-experience', label: 'تجربه کاربری تجارت الکترونیک ایران – زومون' },
      { href: 'https://digiato.com/iran-technology-news/market-share-tapsi-1404', label: 'سهم بازار تپسی ۱۴۰۴ – دیجیاتو' },
      {
        href: 'https://digiato.global/interview/tapsi-disputes-snapp-market-share-revenue',
        label: 'اختلاف تپسی با اسنپ بر سر سهم بازار و درآمد – دیجیاتو',
      },
    ],
  },
];
