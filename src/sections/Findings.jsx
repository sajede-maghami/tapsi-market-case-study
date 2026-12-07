import Section from '../components/Section.jsx';
import Callout from '../components/Callout.jsx';
import BarChart from '../components/BarChart.jsx';
import { charts, screenshots, RESULTS_URL } from '../data.js';

function ScreenshotColumn({ title, tone, images, caption }) {
  return (
    <div className="screenshot-col">
      <p className={`compare-title ${tone}`}>{title}</p>
      {images.map((img) => (
        <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
      ))}
      <p>{caption}</p>
    </div>
  );
}

export default function Findings() {
  return (
    <Section title="۷. یافته‌های پرسش‌نامه بهینه‌شده (n = ۴۳)">
      <Callout variant="success">
        پرسش‌نامه با تمرکز مستقیم روی سه اولویت اصلی طراحی شد. ۷۷٪ پاسخ‌دهندگان حداقل یک‌بار
        از تپسی مارکت خرید کرده‌اند.
      </Callout>

      <h3>۷.۱ دموگرافیک و رفتار</h3>
      <BarChart rows={charts.age} />
      <p>جنسیت: زن ۵۸٪ · مرد ۴۰٪ | شهر: تهران ۵۶٪ · اصفهان ۱۹٪ · کرج ۱۲٪</p>
      <p>
        اپ اصلی فعلی: <strong>اسنپ مارکت ۷۲٪</strong> · تپسی مارکت ۱۴٪
      </p>

      <h3>۷.۲ تجربه با تپسی مارکت</h3>
      <BarChart rows={charts.satisfaction} />
      <h4>مطابقت زمان تحویل با وعده اپ</h4>
      <BarChart rows={charts.etaMatch} />
      <p>
        <strong>۷۸٪</strong> مشکل تأخیر نسبت به وعده اپ را تجربه کرده‌اند.
      </p>

      <h3>۷.۳ اولویت ۱ — سفارش حجیم و پیک ماشینی</h3>
      <Callout variant="danger">
        <strong>۶۳٪</strong> حداقل یک‌بار تجربه کرده‌اند که سفارش به خاطر حجم/وزن با مشکل پیک
        مواجه شود (۴۲٪ یک-دو بار · ۲۱٪ چند بار).
      </Callout>
      <BarChart rows={charts.carCourierImpact} />
      <p>
        <strong>۷۷٪</strong> معتقدند تخصیص خودکار پیک ماشینی تأثیر زیاد یا خیلی زیاد روی رضایت
        و اعتمادشان دارد.
      </p>

      <h3>۷.۴ اولویت ۲ — خرید راحت</h3>
      <Callout variant="danger">
        <strong>۷۳٪</strong> جریان فعلی (انتخاب فروشگاه قبل از ساخت سبد) را آزاردهنده یا خیلی
        آزاردهنده می‌دانند.
      </Callout>
      <BarChart rows={charts.easyBuyLikelihood} />
      <p>
        <strong>۸۴٪</strong> گفته‌اند اگر قابلیت خرید راحت اضافه شود، احتمال زیاد یا خیلی زیاد
        بیشتری از تپسی استفاده می‌کنند.
      </p>

      <h4>مقایسه بصری: تپسی vs اسنپ (خرید راحت)</h4>
      <div className="screenshot-grid">
        <ScreenshotColumn
          title="تپسی مارکت (وضعیت فعلی)"
          tone="bad"
          images={screenshots.tapsi}
          caption="کاربر باید اول فروشگاه را انتخاب کند و بعد سبد بسازد"
        />
        <ScreenshotColumn
          title="اسنپ مارکت (خرید راحت)"
          tone="good"
          images={screenshots.snapp}
          caption="کاربر اول سبد را می‌سازد، بعد فروشگاه مناسب را انتخاب می‌کند"
        />
      </div>

      <h3>۷.۵ اولویت ۳ — ETA صادقانه + جبران</h3>
      <BarChart rows={charts.etaTrust} />
      <p>
        <strong>۷۲٪</strong> تأثیر مثبت زیاد یا خیلی زیاد روی اعتماد گزارش کرده‌اند.
      </p>

      <h3>۷.۶ عوامل انتخاب و وفاداری</h3>
      <BarChart rows={charts.choiceFactors} />
      <p>
        <strong>عامل اول وفاداری:</strong> تحویل همیشه به‌موقع (۶۳٪) · قیمت رقابتی مداوم (۴۹٪)
        · تجربه کاربری راحت (۴۴٪)
      </p>

      <div className="questionnaire-cta">
        <h3>پنل نتایج زنده</h3>
        <a href={RESULTS_URL} target="_blank" rel="noopener noreferrer">
          مشاهده نتایج کامل پرسش‌نامه
        </a>
      </div>
    </Section>
  );
}
