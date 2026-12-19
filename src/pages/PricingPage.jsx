import { useState } from "react";
import PageShell from "./PageShell";
import { Link } from "../i18n/Link";
import { useLang } from "../i18n/LangContext";
import { getPage } from "../seo/registry";
import { trackEvent } from "../lib/analytics";
import { ScopeTable, linkStyle } from "../features/services/Scope";

// Approved toman rates only. Base includes one template and one language.
function estimate(type, templates, languages, connections) {
  try {
    const rates = JSON.parse(import.meta.env.VITE_QUOTE_RATES || "{}");
    const fees = [rates[type], rates.template, rates.language, rates.integration];
    if (!fees.every(v => Number.isSafeInteger(v) && v > 0)) return null;
    const total = fees[0] + (templates-1)*fees[1] + (languages-1)*fees[2] + connections*fees[3];
    return Number.isSafeInteger(total) ? total : null;
  } catch { return null; }
}

export default function PricingPage() {
  const { lang, isEn, n } = useLang();
  const page = getPage("/pricing", lang);
  const [result, setResult] = useState(null);
  const types = isEn ? {store:"Store", corporate:"Corporate", custom:"Custom"} :
    {store:"فروشگاهی", corporate:"شرکتی", custom:"اختصاصی"};
  const labels = isEn ? ["Page templates","Languages","Integrations"] : ["تعداد قالب‌های متمایز","تعداد زبان‌ها","تعداد اتصال‌ها"];
  function calculate(e) {
    e.preventDefault();
    const {type,templates,languages,connections} = Object.fromEntries(new FormData(e.currentTarget));
    const total = estimate(type,+templates,+languages,+connections);
    const summary = [types[type], ...[templates,languages,connections].map((v,i) => labels[i] + " " + n(v))].join(" • ");
    setResult({summary,total});
    trackEvent("calculate_estimate", {site_type:type, templates:+templates, languages:+languages, integrations:+connections});
  }
  return <PageShell path="/pricing" hideCta>
    <section className="mx-auto max-w-4xl px-5 pb-16 leading-8">
      <h1 className="mb-5 text-3xl font-black">{page.h1}</h1>
      <p>{isEn ? "A hundred products can share a single layout. Count distinct designs like the catalogue, product page and checkout. Each connection to an external system such as a warehouse counts separately." : "صد محصول می‌توانند یک قالب داشته باشند. طرح‌های متفاوت مثل فهرست کالا، صفحه محصول و تسویه‌حساب را بشمارید. هر ارتباط با یک سرویس بیرونی مثل انبار یا درگاه، یک اتصال محسوب می‌شود."}</p>
      <form className="my-7 grid gap-5 rounded-3xl border border-border bg-surface p-5 sm:grid-cols-2" onSubmit={calculate} onChange={() => setResult(null)}>
        <label>{isEn ? "Website type" : "نوع سایت"}<select name="type" className="mt-2 block w-full rounded-xl bg-background">
          {Object.entries(types).map(([id,name]) => <option value={id} key={id}>{name}</option>)}
        </select></label>
        {["templates","languages","connections"].map((key,i) => <label key={key}>{labels[i]}
          <input required type="number" inputMode="numeric" name={key} min={i===2?0:1} max={999} defaultValue={[3,1,0][i]} className="mt-2 block w-full rounded-xl bg-background" />
        </label>)}
        <button className="rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground">{isEn ? "Review scope" : "بررسی دامنه پروژه"}</button>
        <div aria-live="polite" className="sm:col-span-2">{result && <>
          <p>{result.summary}</p>
          <p className="font-bold">{result.total ? (isEn ? "Estimated setup in toman " : "برآورد اولیه راه‌اندازی به تومان ") + n(result.total) : isEn ? "A quote requires a review of your requirements." : "برای اعلام مبلغ، تیم باید جزئیات امکانات و اتصال‌ها را بررسی کند."}</p>
          <Link className={linkStyle} to="/contact" state={{brief:result.summary}}>{isEn ? "Request a review with these details" : "درخواست برآورد با همین مشخصات"}</Link>
        </>}</div>
      </form>
      <ScopeTable />
      <p>{isEn ? "Hosting, renewals and maintenance are separate from implementation. Compare proposals with the same acceptance tests, source code access and support response times." : "هزینه هاست، تمدید دامنه و نگهداری دوره‌ای از اجرای اولیه جداست. برای مقایسه دو پیشنهاد، سناریوهای تست، دسترسی به کد منبع و زمان پاسخ پشتیبانی را یکسان در نظر بگیرید."}</p>
      <Link className={linkStyle} to="/web-design/store">{isEn ? "Explore store design" : "مشاهده مراحل طراحی فروشگاه"}</Link>
    </section>
  </PageShell>;
}
