import { useEffect } from "react";
import { usePathname } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { useSite } from "@/components/site/SiteContent";

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(selector.startsWith("link") ? "link" : "meta");
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }
}

export function DocumentMeta() {
  const pathname = usePathname();
  const { site, pages, chrome } = useSite();

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": `${site.name} | Technology, Research & Innovation`,
      "/about": `${pages.about.title} | ${site.shortName}`,
      "/services": `${pages.services.title} | ${site.shortName}`,
      "/services/technology": `${pages.technology.title} | ${site.shortName}`,
      "/services/ai-data": `${pages.ai.title} | ${site.shortName}`,
      "/services/blockchain": `${pages.blockchain.title} | ${site.shortName}`,
      "/services/advisory": `${pages.advisory.title} | ${site.shortName}`,
      "/services/research-policy": `${pages.research.title} | ${site.shortName}`,
      "/services/cybersecurity": `${pages.cybersecurity.title} | ${site.shortName}`,
      "/labs": `${pages.labs.title} | ${site.shortName}`,
      "/products": `${pages.products.title} | ${site.shortName}`,
      "/ecosystem": `${pages.ecosystem.title} | ${site.shortName}`,
      "/industries": `${pages.industries.title} | ${site.shortName}`,
      "/insights": `${chrome.insights.title} | ${site.shortName}`,
      "/careers": `${pages.careers.title} | ${site.shortName}`,
      "/contact": `${pages.contact.title} | ${site.shortName}`,
      "/privacy": `${pages.privacy.title} | ${site.shortName}`,
      "/terms": `${pages.terms.title} | ${site.shortName}`,
    };

    const descriptions: Record<string, string> = {
      "/": site.description,
      "/about": pages.about.description,
      "/services": pages.services.description,
      "/products": pages.products.description,
      "/labs": pages.labs.description,
      "/contact": pages.contact.description,
    };

    const title = titles[pathname] ?? `${site.name}`;
    const description = descriptions[pathname] ?? site.description;
    const canonical = `${siteConfig.url}${pathname === "/" ? "" : pathname}`;

    document.title = title;
    setMeta('meta[name="description"]', { name: "description", content: description });
    setMeta('link[rel="canonical"]', { rel: "canonical", href: canonical });
    setMeta('meta[property="og:title"]', { property: "og:title", content: title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: description });
    setMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
  }, [pathname, site, pages, chrome]);

  return null;
}
