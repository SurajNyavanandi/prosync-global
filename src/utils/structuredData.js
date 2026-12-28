import { globalCompanyData } from "../data/globalCompanyData";

/**
 * JSON-LD Structured Data builders for Prosync Global.
 * All schemas strictly match visible page content (no fabricated ratings, reviews, or awards).
 */
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: globalCompanyData.brandName,
    url: globalCompanyData.domain,
    logo: globalCompanyData.iconUrl,
    description:
      "Institutional investment research and decision-support partner for family offices, AIFs, PE/VC firms, asset managers, hedge funds, and investment advisors.",
    email: globalCompanyData.email,
    sameAs: [globalCompanyData.indiaDomain],
    parentOrganization: {
      "@type": "Organization",
      name: globalCompanyData.indiaBrandName,
      url: globalCompanyData.indiaDomain,
    },
    areaServed: globalCompanyData.priorityMarkets,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: globalCompanyData.brandName,
    url: globalCompanyData.domain,
    inLanguage: "en",
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription || service.heroSummary,
    url: `${globalCompanyData.domain}${service.to}`,
    provider: {
      "@type": "Organization",
      name: globalCompanyData.brandName,
      url: globalCompanyData.domain,
    },
    areaServed: globalCompanyData.priorityMarkets,
  };
}

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      "@type": "Person",
      name: article.authorName || "Prosync Global Research Team",
    },
    publisher: {
      "@type": "Organization",
      name: globalCompanyData.brandName,
      url: globalCompanyData.domain,
      logo: {
        "@type": "ImageObject",
        url: globalCompanyData.iconUrl,
      },
    },
    mainEntityOfPage: `${globalCompanyData.domain}/insights/${article.slug}`,
  };
}

export function buildPersonSchema(person) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    worksFor: {
      "@type": "Organization",
      name: globalCompanyData.brandName,
      url: globalCompanyData.domain,
    },
  };
}
