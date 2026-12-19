import { useLang } from "../../i18n/LangContext";
import { Link } from "../../i18n/Link";
import { getProjectsRaw } from "../../i18n/text";
import ProjectCard from "../home/ProjectCard";

export const linkStyle = "inline-block py-2 font-bold underline underline-offset-4 hover:text-primary";

export function ScopeTable() {
  const { isEn } = useLang();
  const rows = isEn ? [
    ["Scope", "Base proposal", "Quoted separately"],
    ["Design", "Responsive layouts for agreed pages", "Extra templates and languages"],
    ["Stock", "Manual product and stock updates", "Warehouse or accounting sync"],
    ["Orders", "Cart and order status", "Gateway integration, reconciliation and shipping APIs"],
    ["Handover", "Acceptance tests and admin walkthrough", "Maintenance, hosting and ongoing support"],
  ] : [
    ["بخش پروژه", "پیشنهاد پایه", "اختیاری با برآورد جداگانه"],
    ["طراحی", "نسخه موبایل و دسکتاپ صفحات توافق‌شده", "قالب‌های بیشتر و زبان دوم"],
    ["انبار", "ثبت دستی کالا و موجودی در پنل", "همگام‌سازی با انبار یا حسابداری"],
    ["سفارش", "سبد خرید و پیگیری وضعیت سفارش", "اتصال درگاه، تطبیق تراکنش و سرویس ارسال"],
    ["تحویل", "آزمون پذیرش و آموزش پنل", "نگهداری، میزبانی و پشتیبانی دوره‌ای"],
  ];
  return <table className="my-6 w-full table-fixed overflow-hidden rounded-2xl text-start text-sm leading-7">
    <caption className="pb-4 text-start text-lg font-bold">{isEn ? "Sample store proposal" : "مقایسه امکانات پایه و اختیاری فروشگاه"}</caption>
    <thead className="bg-primary text-primary-foreground"><tr>{rows[0].map((cell,i) =>
      <th key={cell} scope="col" className={i ? "p-2 text-start" : "w-1/4 p-2 text-start"}>{cell}</th>)}</tr></thead>
    <tbody>{rows.slice(1).map(([label,base,extra]) => <tr key={label} className="border-b border-border bg-surface-2 align-top">
      <th scope="row" className="p-2 text-start">{label}</th><td className="p-2">{base}</td><td className="p-2">{extra}</td>
    </tr>)}</tbody>
  </table>;
}

export function StoreExample() {
  const { lang, isEn } = useLang();
  const project = getProjectsRaw(lang).find(p => p.id === 2);
  return <section className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[2fr_1fr]">
    <div className="min-w-0 leading-8">
      <h2 className="mb-4 text-2xl font-black">{isEn ? "From product selection to order" : "از انتخاب محصول تا ثبت سفارش"}</h2>
      <p>{isEn ? "Try the menu and cart in Sofreh. For a store with variants, each size needs its own stock count. Before launch we agree on when to reserve the last item and how to release it after a failed payment." : "در نمونه «سفره» مسیر انتخاب از منوی دسته‌بندی‌شده تا سبد خرید را ببینید. در فروشگاهی با چند سایز، موجودی هر سایز جداست. پیش از اجرا مشخص می‌کنیم آخرین کالا چه زمانی رزرو شود و اگر پرداخت ناموفق بود، چه زمانی به موجودی برگردد."}</p>
      <ScopeTable />
      <p>{isEn ? "We review your catalogue, approve a mobile prototype together and test orders before handover. The proposal separates setup, integrations and recurring costs, with a delivery schedule and written support terms." : "ابتدا فهرست محصولات را بررسی می‌کنیم. بعد از تأیید طرح موبایل، فروشگاه را با React و Laravel می‌سازیم و پیش از تحویل، ثبت و پیگیری سفارش را با شما تست می‌کنیم. زمان تحویل، دوره رفع اشکال و زمان پاسخ پشتیبانی در پیشنهاد مکتوب مشخص می‌شود."}</p>
      <Link to="/pricing" className={linkStyle}>{isEn ? "Estimate setup and integration costs" : "برآورد هزینه راه‌اندازی و اتصال‌ها"}</Link>
      <Link to="/contact" className="mx-3 inline-block rounded-full bg-primary px-5 py-2 font-bold text-primary-foreground">{isEn ? "Request a store quote" : "درخواست برآورد فروشگاه"}</Link>
    </div>
    <ProjectCard project={project} index={0} />
  </section>;
}
