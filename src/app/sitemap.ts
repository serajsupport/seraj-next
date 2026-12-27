import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { PRODUCTS } from "@/data/products";
import { STATIC_PATHS, languageAlternates, localeUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...PRODUCTS.map((p) => `/products/${p.slug}`),
  ];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/products") ? 0.9 : 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
