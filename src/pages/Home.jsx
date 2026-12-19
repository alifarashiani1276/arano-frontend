import { useLang } from "../i18n/LangContext";
import useScrollFx from "../hooks/useScrollFx";
import Navbar from "../features/home/Navbar";
import Hero from "../features/home/Hero";
import Marquee from "../features/home/Marquee";
import Stats from "../features/home/Stats";
import ExploreLinks from "../features/home/ExploreLinks";
import Team from "../features/home/Team";
import Contact from "../features/home/Contact";
import Reviews from "../features/home/Reviews";
import Footer from "../features/home/Footer";
import SeoCopySection from "../seo/SeoCopySection";
import Seo from "../seo/Seo";

export default function Home() {
  useScrollFx();
  const { isEn } = useLang();

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Seo path="/" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        {isEn ? "Skip to main content" : "پرش به محتوای اصلی"}
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Marquee />
        <Stats />
        <ExploreLinks />
        <SeoCopySection path="/" />
        <Team compact />
        <Contact compact />
        <Reviews />
      </main>

      <Footer />
    </div>
  );
}
