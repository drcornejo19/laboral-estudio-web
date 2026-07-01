import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.seo.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fbfaf7",
    theme_color: "#211437",
    categories: ["legal", "business"],
    lang: "es-AR",
    icons: [
      {
        src: siteConfig.assets.logoSymbolSmall,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: siteConfig.assets.logoSymbol,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
