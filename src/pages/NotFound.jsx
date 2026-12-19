import { useLocation } from "react-router-dom";
import { useLang } from "../i18n/LangContext";
import { Link } from "../i18n/Link";
import Seo from "../seo/Seo";

export default function NotFound() {
  const { pathname } = useLocation();
  const { isEn } = useLang();
  const title = isEn ? "Page not found" : "صفحه پیدا نشد";
  return <main className="mx-auto max-w-3xl px-5 py-24">
    <Seo path={pathname} meta={{ title, description: title, noindex: true }} />
    <h1 className="mb-6 text-3xl font-black">{title}</h1>
    <Link className="underline" to="/">{isEn ? "Back to home" : "بازگشت به خانه"}</Link>
  </main>;
}
