import { SEO_COPY_FA } from "../data/seoCopyFa";
import { useLang } from "../i18n/LangContext";
import { Link } from "../i18n/Link";

// Visible, semantic internal-link section; existing content and layouts are retained.
export default function SeoCopySection({ path }) {
  const { isEn } = useLang();
  const copy = SEO_COPY_FA[path];
  if (isEn || !copy) return null;
  return (
    <section aria-labelledby="seo-copy-title" className="py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-3xl border border-border bg-surface-2 p-6 sm:p-10">
          <h2 id="seo-copy-title" className="text-xl font-black leading-relaxed md:text-3xl">{copy.sectionTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted md:text-lg">{copy.sectionBody}</p>
          <Link to={copy.linkHref} className="mt-6 inline-flex max-w-full rounded-full border border-primary px-5 py-3 text-sm font-bold text-foreground hover:bg-primary/10 focus-visible:outline focus-visible:outline-primary">{copy.linkLabel}</Link>
        </div>
      </div>
    </section>
  );
}
