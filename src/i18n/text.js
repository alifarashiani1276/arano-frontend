// Language-aware data selectors (plain JS: used by components, registry and the build plugin).
// Persian sources stay untouched in src/data/* and src/config/site.js;
// English text lives in src/i18n/en/* and is merged over them.

import { SEO_COPY_FA } from "../data/seoCopyFa.js";
import { site as FA_SITE } from "../config/site.js";
import { SERVICE_PAGES as BASE_SERVICE_PAGES, SERVICE_GROUPS } from "../data/servicePages.js";
import { WEB_DESIGN_CONTENT } from "../data/webDesignContent.js";
import { SERVICES_CONTENT_VOL2 } from "../data/servicesContentVol2.js";
import { WEB_DESIGN_PILLAR } from "../data/webDesignPillar.js";
import { TEAM } from "../data/team.js";
import { PROJECTS } from "../data/projects.js";
import { SERVICES } from "../data/services.js";
import { termsMeta as FA_TERMS_META, termsSections as FA_TERMS } from "../data/terms.js";
import { BLOG_CATEGORIES } from "../data/blog.js";

import { EN_SITE } from "./en/site.js";
import { EN_SERVICE_PAGES } from "./en/servicePages.js";
import { EN_WEB_DESIGN_CONTENT } from "./en/webDesignContent.js";
import { EN_SERVICES_CONTENT_VOL2 } from "./en/servicesContentVol2.js";
import { EN_WEB_DESIGN_PILLAR } from "./en/webDesignPillar.js";
import { EN_SERVICES, EN_TEAM, EN_PROJECTS, EN_BLOG_CATEGORIES, EN_GROUPS } from "./en/data.js";
import { termsMeta as EN_TERMS_META, termsSections as EN_TERMS } from "./en/terms.js";

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// Objects merge recursively; arrays and primitives from `en` replace the Persian ones.
export function deepMerge(fa, en) {
  if (!isObj(fa) || !isObj(en)) return en ?? fa;
  const out = { ...fa };
  for (const key of Object.keys(en)) out[key] = deepMerge(fa[key], en[key]);
  return out;
}

const SITE_EN = deepMerge(FA_SITE, EN_SITE);
const FA_SITE_SEO = {
  ...FA_SITE,
  hero: { ...FA_SITE.hero, titleLines: ["آرانو؛ تیم", "طراحی سایت، برندینگ و سئو"], highlightLine: 1, description: SEO_COPY_FA["/"].intro },
  sections: Object.fromEntries(Object.entries(FA_SITE.sections).map(([key, section]) => {
    const copy = SEO_COPY_FA[`/${key}`];
    return [key, copy ? { ...section, title: copy.h1, description: copy.intro } : section];
  })),
  nav: FA_SITE.nav.map((item) => item.href === "/web-design" ? { ...item, items: item.items.filter((link) => link.href !== "/web-design/wordpress") } : item.href === "/blog" ? { ...item, items: [
    { label: "راهنمای انتخاب وردپرس یا توسعه اختصاصی", href: "/web-design/wordpress" },
    { label: "راهنمای بازطراحی سایت وردپرسی", href: "/services/wordpress-theme" },
  ] } : item),
};
export const getSite = (lang) => (lang === "en" ? SITE_EN : FA_SITE_SEO);

// Persian: the SEO specialist's full text (src/data/webDesignContent.js) is merged over the 8 /web-design/* pages.
// Full SEO text per page: Vol.1 (8 /web-design/* pages) + Vol.2 (4 main services + 5 site types).
const FA_CONTENT = { ...WEB_DESIGN_CONTENT, ...SERVICES_CONTENT_VOL2 };
const EN_CONTENT = { ...EN_WEB_DESIGN_CONTENT, ...EN_SERVICES_CONTENT_VOL2 };

const SERVICE_PAGES = BASE_SERVICE_PAGES.map((p) =>
  (() => {
    const page = { ...p, ...(FA_CONTENT[p.slug] ?? {}) };
    const copy = SEO_COPY_FA[p.path];
    if (!copy) return page;
    const guide = p.slug === "wordpress" || p.slug === "wordpress-theme";
    const guideContent = p.slug === "wordpress" ? {
      body: page.body.filter((block, index) => ![0, 1, 4, 5, 13, 14, 15, 16].includes(index)).map((block) =>
        block.type === "p" && block.text.includes("ما قالب را سبک") ? { ...block, text: "قالب سنگین و افزونه‌های زیاد ممکن است سرعت سایت را کاهش دهند. برای بررسی، اندازه تصاویر، درخواست‌ها و کش را بسنجید." } : block),
      faq: page.faq.map((item) => item.q === "فروشگاه هم با وردپرس می‌سازید؟" ? { ...item, a: "ووکامرس برای فروشگاه‌های وردپرسی قابل بررسی است. آرانو پروژه‌های مشتری را با React و Laravel توسعه می‌دهد." } : item.q === "آیا خودم می‌توانم محتوا را ویرایش کنم؟" ? { ...item, a: "وردپرس امکان مدیریت محتوا دارد؛ شیوه مدیریت محتوا در توسعه اختصاصی به نیاز پروژه بستگی دارد." } : item),
      tech: ["WordPress", "React", "Laravel"],
    } : p.slug === "wordpress-theme" ? {
      about: copy.intro,
      tech: ["WordPress", "React", "Laravel"],
      faq: page.faq.map((item) => item.q === "طراحی قالب با Figma شروع می‌شود؟" ? { q: "بازطراحی رابط از کجا شروع می‌شود؟", a: "ابتدا صفحه‌های پرتکرار و اتصال‌های ضروری بررسی می‌شوند؛ سپس دامنه بازطراحی یا مهاجرت مشخص می‌شود." } : item),
    } : {};
    return { ...page, ...guideContent, heading: copy.h1, seoTitle: copy.title, description: copy.description,
      intro: copy.intro,
      ...(guide ? { displayGroup: "guides", name: p.slug === "wordpress" ? "راهنمای انتخاب وردپرس یا توسعه اختصاصی" : "راهنمای بازطراحی سایت وردپرسی", short: copy.intro, cta: null, imageAlt: copy.h1 } : {}),
    };
  })(),
);

const SERVICE_PAGES_EN = BASE_SERVICE_PAGES.map((p) => {
  const en = EN_SERVICE_PAGES[p.slug];
  if (!en) return p;
  // `short` of the four main services mirrors src/data/services.js
  // EN_WEB_DESIGN_CONTENT (full SEO text of the 8 /web-design/* pages) is merged last.
  return { ...p, ...en, tags: p.tags, ...(EN_CONTENT[p.slug] ?? {}) };
});
export const getServicePages = (lang) =>
  lang === "en" ? SERVICE_PAGES_EN : SERVICE_PAGES;

// Full text of the /web-design pillar page (SEO specialist's "Step 2" file), Persian and English.
export const getWebDesignPillar = (lang) =>
  lang === "en" ? EN_WEB_DESIGN_PILLAR : { ...WEB_DESIGN_PILLAR, heading: SEO_COPY_FA["/web-design"].h1, short: SEO_COPY_FA["/web-design"].intro, intro: WEB_DESIGN_PILLAR.intro };

const GROUPS_EN = SERVICE_GROUPS.map((g) => ({ ...g, ...EN_GROUPS[g.id] }));
export const getServiceGroups = (lang) => (lang === "en" ? GROUPS_EN : [...SERVICE_GROUPS, { id: "guides", anchor: "guides", title: "راهنماها", description: "راهنمای انتخاب فناوری و بازطراحی سایت موجود.", base: "/blog" }]);

const TEAM_EN = TEAM.map((m) => {
  const en = EN_TEAM[m.id] ?? {};
  return {
    ...m,
    ...en,
    links: m.links.map((l, i) => ({ ...l, ...(en.links?.[i] ?? {}) })),
  };
});
export const getTeam = (lang) => (lang === "en" ? TEAM_EN : TEAM);

export const getProjectsRaw = (lang) =>
  lang === "en"
    ? PROJECTS.map((p) => ({ ...p, ...(EN_PROJECTS[p.id] ?? {}) }))
    : PROJECTS;

export const getServices = (lang) =>
  lang === "en" ? SERVICES.map((s) => ({ ...s, ...(EN_SERVICES[s.id] ?? {}) })) : SERVICES;

export const getTerms = (lang) =>
  lang === "en"
    ? { meta: EN_TERMS_META, sections: EN_TERMS }
    : { meta: FA_TERMS_META, sections: FA_TERMS };

const CATS = {
  fa: BLOG_CATEGORIES,
  en: BLOG_CATEGORIES.map((c) => ({ ...c, ...(EN_BLOG_CATEGORIES[c.slug] ?? {}) })),
};
export const getBlogCategories = (lang) => (lang === "en" ? CATS.en : CATS.fa);
