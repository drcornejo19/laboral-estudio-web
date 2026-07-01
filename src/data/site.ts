import type { NavItem } from "@/types/content";

export const siteConfig = {
  name: "Laboral Estudio de Abogados",
  shortName: "LABORAL",
  subtitle: "Estudio de Abogados",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://laboral-estudio-abogados.vercel.app",
  location: "La Rioja 532\nCórdoba, Argentina",
  region: "Córdoba",
  country: "AR",
  locale: "es_AR",
  description:
    "Estudio jurídico laboral en Córdoba especializado en asesoramiento para trabajadores.",
  contact: {
    whatsappDisplay: "3572 679215",
    whatsappNumber: "5493572679215",
    phoneInternational: "+54 9 3572 679215",
    instagramHandle: "@abogados.en.cordoba",
    instagramUrl: "https://www.instagram.com/abogados.en.cordoba/",
  },
  assets: {
    logoSymbol: "/brand/laboral-symbol-transparent-512.png",
    logoSymbolSmall: "/brand/laboral-symbol-transparent-192.png",
    logoFull: "/brand/laboral-logo-full.png",
    logoWordmark: "/brand/laboral-logo-wordmark.png",
    ogImage: "/brand/laboral-og.jpg",
  },
  seo: {
    title: "Laboral Estudio de Abogados | Derecho laboral en Córdoba",
    description:
      "Abogados laboralistas en Córdoba para trabajadores. Asesoramiento en despidos, indemnizaciones, trabajo en negro, ART, accidentes laborales, horas extras y diferencias salariales.",
    keywords: [
      "abogados laboralistas",
      "derecho laboral",
      "abogado laboral Córdoba",
      "abogado laboral para trabajadores",
      "despidos",
      "indemnización laboral",
      "trabajo en negro",
      "trabajo parcialmente registrado",
      "accidentes laborales",
      "ART",
      "horas extras",
      "diferencias salariales",
      "abogada laboral Córdoba",
      "estudio jurídico laboral Córdoba",
      "despidos Córdoba",
      "trabajo en negro Córdoba",
      "accidentes laborales Córdoba",
      "ART Córdoba",
      "indemnización laboral Córdoba",
    ],
    openGraphDescription:
      "Asesoramiento laboral para trabajadores en despidos, indemnizaciones, trabajo en negro, ART y diferencias salariales.",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "FAQ", href: "/#preguntas" },
  { label: "Contacto", href: "/#contacto" },
];
