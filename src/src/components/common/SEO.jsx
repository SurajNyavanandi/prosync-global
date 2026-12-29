import { useEffect } from "react";
import { globalCompanyData } from "../../data/globalCompanyData";

/**
 * SEO Component: Updates document title, canonical link, meta description,
 * robots directive, search engine verification tags, OpenGraph/Twitter tags,
 * and JSON-LD structured data for global.prosyncindia.com.
 */
export default function SEO({
  title = "Prosync Global | Your Extended Investment Research Team",
  description = "Institutional investment research and decision-support partner for family offices, AIFs, PE/VC firms, asset managers, hedge funds, and investment advisors.",
  canonical = "https://global.prosyncindia.com/",
  image = globalCompanyData.ogImageUrl,
  noindex = false,
  jsonLd = null,
}) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector, attr, attrVal, content) => {
      if (!content) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="title"]', "name", "title", title);
    setMeta('meta[name="description"]', "name", "description", description);

    const gscToken = import.meta.env.VITE_GSC_VERIFICATION;
    if (gscToken) {
      setMeta('meta[name="google-site-verification"]', "name", "google-site-verification", gscToken);
    }

    const bingToken = import.meta.env.VITE_BING_VERIFICATION;
    if (bingToken) {
      setMeta('meta[name="msvalidate.01"]', "name", "msvalidate.01", bingToken);
    }

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) {
      linkCanonical.setAttribute("href", canonical);
    } else {
      linkCanonical = document.createElement("link");
      linkCanonical.rel = "canonical";
      linkCanonical.href = canonical;
      document.head.appendChild(linkCanonical);
    }

    setMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setMeta('meta[property="og:image"]', "property", "og:image", image);

    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:url"]', "name", "twitter:url", canonical);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);

    // Cleanly replace dynamic JSON-LD script tags
    document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove());
    if (jsonLd) {
      const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      schemas.forEach((schema) => {
        if (!schema) return;
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-seo-jsonld", "true");
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [title, description, canonical, image, noindex, jsonLd]);

  return null;
}
