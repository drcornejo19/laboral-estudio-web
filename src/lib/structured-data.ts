import { faqs } from "@/data/faq";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const legalServiceId = `${siteConfig.url}/#legal-service`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.assets.logoSymbol}`,
    sameAs: [siteConfig.contact.instagramUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.phoneInternational,
        contactType: "customer service",
        areaServed: siteConfig.country,
        availableLanguage: ["Spanish"],
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "es-AR",
    publisher: {
      "@id": organizationId,
    },
  };
}

export function legalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "LocalBusiness"],
    "@id": legalServiceId,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneInternational,
    image: `${siteConfig.url}${siteConfig.assets.ogImage}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "La Rioja 532",
      addressLocality: siteConfig.region,
      addressCountry: siteConfig.country,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Córdoba",
      },
      {
        "@type": "Country",
        name: "Argentina",
      },
    ],
    sameAs: [siteConfig.contact.instagramUrl],
    knowsAbout: services.map((service) => service.title),
    parentOrganization: {
      "@id": organizationId,
    },
  };
}

export function attorneySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Attorney",
    "@id": `${siteConfig.url}/#attorney`,
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneInternational,
    areaServed: "Córdoba, Argentina",
    knowsAbout: [
      "Derecho laboral",
      "Despidos",
      "Trabajo en negro",
      "ART",
      "Accidentes laborales",
      "Indemnización laboral",
      "Diferencias salariales",
      "Horas extras",
    ],
  };
}

export function faqPageSchema() {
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

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function siteWideSchemas() {
  return [
    organizationSchema(),
    websiteSchema(),
    legalServiceSchema(),
    attorneySchema(),
  ];
}
