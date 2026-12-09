import { SEO_COPY_FA } from "../data/seoCopyFa";
import { Link } from "../i18n/Link";
import PageShell from "./PageShell";
import BlogEmptyState from "../features/blog/BlogEmptyState";
import BlogListing from "../features/blog/BlogListing";
import CategoryGrid from "../features/blog/CategoryGrid";
import useBlogPosts from "../hooks/useBlogPosts";
import { useLang } from "../i18n/LangContext";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// صفحه‌ی اصلی وبلاگ: /blog
// بدون مقاله: Empty State + noindex. با مقاله: فهرست، جست‌وجو و فیلتر.
export default function BlogPage() {
  const { data: posts = [], isLoading, isError, refetch } = useBlogPosts();
  const { t, isEn } = useLang();
  const copy = SEO_COPY_FA["/blog"];

  return (
    <PageShell path="/blog" seo={{ noindex: !isLoading && !isError && posts.length === 0 }}>
      <section aria-labelledby="blog-title" className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            as="h1"
            id="blog-title"
            eyebrow={t("وبلاگ")}
            title={isEn ? t("وبلاگ آرانو") : copy.h1}
            description={isEn ? t("مقاله‌های تخصصی درباره‌ی توسعه نرم‌افزار، طراحی رابط، طراحی سایت و سئو.") : copy.intro}
          />

          <div className="mt-12">
            <BlogListing
              posts={posts}
              isLoading={isLoading}
              isError={isError}
              refetch={refetch}
              emptyState={
                <BlogEmptyState
                  title={t("به‌زودی مطالب و مقالات تخصصی آرانو در این بخش منتشر خواهند شد.")}
                  description={t("تا آن زمان می‌توانی با خدمات و نمونه‌کارهای ما آشنا شوی.")}
                  actions={[
                    { label: t("خدمات آرانو"), to: "/services", primary: true },
                    { label: t("نمونه‌کارها"), to: "/portfolio" },
                  ]}
                />
              }
            />
          </div>

          {!isEn && (
            <section aria-labelledby="blog-guides-title" className="mt-16">
              <h2 id="blog-guides-title" className="text-2xl font-black md:text-3xl">راهنماها</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link to="/web-design/wordpress" className="rounded-2xl border border-border bg-surface p-5 font-bold hover:border-primary">راهنمای انتخاب وردپرس یا توسعه اختصاصی</Link>
                <Link to="/services/wordpress-theme" className="rounded-2xl border border-border bg-surface p-5 font-bold hover:border-primary">راهنمای بازطراحی سایت وردپرسی</Link>
              </div>
            </section>
          )}
          <section aria-labelledby="blog-categories-title" className="mt-24">
            <Reveal>
              <h2 id="blog-categories-title" className="text-2xl font-black md:text-3xl">
                {t("دسته‌بندی‌های وبلاگ")}
              </h2>
            </Reveal>
            <div className="mt-8">
              <CategoryGrid posts={posts} />
            </div>
          </section>
        </div>
      </section>
    </PageShell>
  );
}
