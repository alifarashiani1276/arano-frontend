import { SEO_COPY_FA } from "../data/seoCopyFa";
import { useLang } from "../i18n/LangContext";
import { Link } from "../i18n/Link";

// Visible, semantic internal-link section; existing content and layouts are retained.
export default function SeoCopySection({ path }) {
  const { isEn } = useLang();
  const copy = SEO_COPY_FA[path];
  if (isEn && ["/about", "/team"].includes(path)) return (
    <p className="mx-auto max-w-6xl px-5 py-8 leading-8">ARANO brings design and development together.{" "}
      <Link className="underline" to={path === "/team" ? "/about" : "/team"}>{path === "/team" ? "About ARANO" : "Meet the team"}</Link>
    </p>
  );
  if (isEn || !copy) return null;
  return (
    <section aria-labelledby="seo-copy-title" className="py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-3xl border border-border bg-surface-2 p-6 sm:p-10">
          <h2 id="seo-copy-title" className="text-xl font-black leading-relaxed md:text-3xl">{copy.sectionTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted md:text-lg">{copy.sectionBody}</p>
          {path === "/" && <div className="mt-4 flex flex-wrap gap-5 font-bold underline underline-offset-4">
            <Link to="/web-design#mashhad">طراحی سایت در مشهد</Link>
            <Link to="/pricing">هزینه طراحی سایت</Link>
          </div>}
          {["/about", "/team"].includes(path) && <p className="mt-4 leading-8">
            آرانو (<bdi>ARANO</bdi>) تیم طراحی سایت و دیجیتال مارکتینگ است.{" "}
            <Link className="underline" to={path === "/about" ? "/team" : "/about"}>{path === "/about" ? "اعضای تیم آرانو" : "درباره آرانو"}</Link>
          </p>}
          <Link to={copy.linkHref} className="mt-6 inline-flex max-w-full rounded-full border border-primary px-5 py-3 text-sm font-bold text-foreground hover:bg-primary/10 focus-visible:outline focus-visible:outline-primary">{copy.linkLabel}</Link>
        </div>
      </div>
    </section>
  );
}
