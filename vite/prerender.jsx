import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LangProvider } from "../src/i18n/LangContext";
import { stripLang } from "../src/i18n/config";
import { getProjectsRaw } from "../src/i18n/text";
import Pricing from "../src/pages/PricingPage";
import Home from "../src/pages/Home";
import About from "../src/pages/AboutPage";
import Team from "../src/pages/TeamPage";
import Portfolio from "../src/pages/PortfolioPage";
import Services from "../src/pages/ServicesPage";
import Contact from "../src/pages/ContactPage";
import Terms from "../src/pages/TermsPage";
import WebDesign from "../src/pages/WebDesignPage";
import Service from "../src/pages/ServicePage";

const pages = { "/pricing": Pricing, "/": Home, "/about": About, "/team": Team, "/portfolio": Portfolio,
  "/services": Services, "/contact": Contact, "/terms": Terms, "/web-design": WebDesign };

export function render(page) {
  const path = stripLang(page.path);
  const Page = page.kind === "service" ? Service : pages[path];
  const client = new QueryClient();
  if (import.meta.env.VITE_USE_MOCK !== "false") {
    client.setQueryData(["projects", page.lang], getProjectsRaw(page.lang));
  }
  return renderToStaticMarkup(
    <StaticRouter location={page.path}>
      <QueryClientProvider client={client}>
        <LangProvider><Page path={path} /></LangProvider>
      </QueryClientProvider>
    </StaticRouter>
  );
}
