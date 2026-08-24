import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
}

const BASE_URL = import.meta.env.VITE_BASE_URL || "https://devportfolio.com";
const DEFAULT_TITLE = "DevPortfolio | MERN Stack Developer";
const DEFAULT_DESCRIPTION = "Senior MERN Stack Developer specializing in scalable web applications, clean code, and exceptional user experiences.";

export function useSEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonical,
  ogImage,
  ogType = "website",
  twitterCard = "summary_large_image",
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector<HTMLMetaElement>(selector);
      if (!meta) {
        meta = document.createElement("meta");
        if (property) meta.setAttribute("property", name);
        else meta.setAttribute("name", name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta("description", description);
    updateMeta("og:title", title, true);
    updateMeta("og:description", description, true);
    updateMeta("og:type", ogType, true);
    updateMeta("og:url", canonical || window.location.href, true);
    updateMeta("og:image", ogImage || `${BASE_URL}/og-default.png`, true);
    updateMeta("twitter:card", twitterCard);
    updateMeta("twitter:title", title);
    updateMeta("twitter:description", description);
    updateMeta("twitter:image", ogImage || `${BASE_URL}/og-default.png`);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonical || window.location.href);

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "DevPortfolio",
      url: BASE_URL,
      sameAs: [
        "https://github.com/Prat-Ek",
        "https://linkedin.com/in/prat-ek",
      ],
      jobTitle: "Senior MERN Stack Developer",
      worksFor: {
        "@type": "Organization",
        name: "DevPortfolio",
      },
    };

    let script = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [title, description, canonical, ogImage, ogType, twitterCard]);
}

export function generatePageTitle(pageTitle: string): string {
  return `${pageTitle} | DevPortfolio`;
}