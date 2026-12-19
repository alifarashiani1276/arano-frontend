import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { stripLang } from "../../i18n/config";
import {
  startAnalytics,
  trackEvent,
  trackPageView,
} from "../../lib/analytics";

// داشبورد و پنل ادمین ردیابی نمی‌شوند (ترافیک داخلی تیم).
const isPrivate = (pathname) =>
  /^\/(admin|dashboard|auth)(\/|$)/.test(stripLang(pathname));

// رویدادهای lead با یک listener سراسری (بدون دست‌زدن به کامپوننت‌ها):
// تماس، واتساپ، تلگرام و کلیک روی لینک‌های «ارتباط/ثبت درخواست مشاوره».
function onClick(e) {
  const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
  if (!a || isPrivate(window.location.pathname)) return;
  const href = a.getAttribute("href") || "";

  if (a.dataset.portfolioId) {
    trackEvent("view_portfolio", { project_id: a.dataset.portfolioId });
  } else if (href.startsWith("tel:")) {
    trackEvent("contact_click", { contact_method: "phone" });
  } else if (/^https?:\/\/(?:wa\.me|(?:[\w-]+\.)*whatsapp\.com)\//i.test(href)) {
    trackEvent("whatsapp_click", { contact_method: "whatsapp" });
  } else if (/t\.me|telegram\./i.test(href)) {
    trackEvent("telegram_click", { contact_method: "telegram" });
  } else {
    let url;
    try {
      url = new URL(href, window.location.origin);
    } catch {
      return;
    }
    if (
      url.origin === window.location.origin &&
      stripLang(url.pathname) === "/contact"
    ) {
      trackEvent("consultation_click", {
        page_path: window.location.pathname,
      });
    }
  }
}

export default function AnalyticsTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!isPrivate(pathname)) startAnalytics();
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  // یک page_view برای هر تغییر مسیر؛ کمی تأخیر تا Seo.jsx عنوان صفحه را ست کند.
  useEffect(() => {
    if (isPrivate(pathname)) return undefined;
    const id = setTimeout(trackPageView, 250);
    return () => clearTimeout(id);
  }, [pathname, search]);

  return null;
}
