import Section from '../components/Section.jsx';
import Callout from '../components/Callout.jsx';
import DataTable from '../components/DataTable.jsx';
import LinkList from '../components/LinkList.jsx';
import { priorities, priorityTable, references, RESULTS_URL } from '../data.js';

export function Priorities() {
  return (
    <Section title="۸. سه اولویت اصلی (نسخه نهایی)">
      <Callout>
        <strong>منطق اولویت‌بندی:</strong>
        <br />
        دنیا به سمت هوش مصنوعی می‌رود درست است، اما شرکت‌های موفق اول{' '}
        <strong>عملیات پایه</strong> را درست می‌کنند، بعد لایه هوشمندی را روی آن می‌سازند.
      </Callout>

      <Callout variant="framework">
        <strong>فریم‌ورک‌ها:</strong> Jobs-to-be-Done (JTBD) · Impact vs Effort ·
        Retention-First Thinking · Opportunity Solution Tree
      </Callout>

      {priorities.map((p) => (
        <div key={p.title}>
          <h3>{p.title}</h3>
          <p>
            <strong>شواهد:</strong> {p.evidence}
          </p>
          <p>
            <strong>راه‌حل:</strong>
          </p>
          <ul>
            {p.solution.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p>
            <strong>تأثیر:</strong> {p.impact}
          </p>
        </div>
      ))}

      <h3>جدول اولویت‌ها</h3>
      <DataTable headers={priorityTable.headers} rows={priorityTable.rows} />
    </Section>
  );
}

export function NextOpportunities() {
  return (
    <Section title="۹. سایر فرصت‌ها (مرحله بعد از تثبیت عملیات پایه)">
      <p>پس از اجرای سه اولویت بالا و پایدار شدن اعتماد:</p>
      <ul>
        <li>
          <strong>سبد خرید پیشنهادی هوشمند (بر اساس تاریخچه):</strong> تشخیص الگوهای خرید
          تکراری (نان هفتگی، شیر هر چند روز، رب ماهانه) و پیشنهاد خودکار. پتانسیل بالا برای
          افزایش تکرار خرید، اما بهتر است روی پایه عملیات پایدار ساخته شود.
        </li>
        <li>بهبود دقت موجودی و فرآیند جایگزینی کالا</li>
        <li>اختیار بیشتر به پشتیبانی برای جبران سریع</li>
        <li>حرکت تدریجی از کد تخفیف پراکنده به برنامه وفاداری ساختاریافته</li>
        <li>بهبودهای جزئی UX (سرعت، جستجو، خرید دوباره سبد)</li>
      </ul>
    </Section>
  );
}

export function Conclusion() {
  return (
    <Section title="۱۰. نتیجه‌گیری و گام بعدی">
      <p>
        داده‌های پرسش‌نامه بهینه‌شده به‌صورت مستقیم و کمی از سه اولویت اصلی حمایت می‌کنند.
        مشکلات دیگر فرضیه نیستند؛ اعداد و پاسخ‌های باز آن‌ها را تأیید کرده‌اند.
      </p>
      <Callout>
        <strong>گام فوری:</strong>
        <br />
        ۱. پیاده‌سازی منطق تخصیص پیک ماشینی برای سفارش‌های بالای آستانه
        <br />
        ۲. شروع MVP قابلیت خرید راحت (سبد کالا-محور)
        <br />
        ۳. اجرای ETA صادقانه + جبران خودکار
        <br />
        ۴. تعریف KPI برای هر اولویت و پایش هفتگی
        <br />
        <br />
        پس از تثبیت این سه مورد: سبد پیشنهادی هوشمند، بهبود موجودی، و برنامه وفاداری.
      </Callout>
    </Section>
  );
}

export function References() {
  return (
    <Section title="۱۱. منابع و مراجع" className="references">
      {references.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <LinkList links={group.links} />
        </div>
      ))}

      <h3>د) منابع اولیه این تحقیق</h3>
      <ul>
        <li>
          پرسش‌نامه بهینه‌شده تپسی مارکت (n=۴۳) —{' '}
          <a href={RESULTS_URL} target="_blank" rel="noopener noreferrer">
            پنل نتایج
          </a>
        </li>
        <li>تحلیل بنچمارک بین‌المللی (Instacart, Gopuff, Rohlik, Picnic)</li>
        <li>مشاهدات کاربران و پاسخ‌های باز پرسش‌نامه</li>
        <li>فریم‌ورک‌های Jobs-to-be-Done، Impact vs Effort و Opportunity Solution Tree</li>
      </ul>
    </Section>
  );
}
