import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";

export const SITE_URL = "https://seraj.store";
export const DEFAULT_OG_IMAGE = "/media/range-wide.jpg";

export const CONTACT = {
  email: "support@seraj.store",
  phone: "+90 582 214 60 95",
  sameAs: [
    "https://instagram.com/o.seraj.store",
    "https://tiktok.com/@oserajstore",
  ],
};

/** Site paths (without locale) that have their own page. */
export const STATIC_PATHS = [
  "",
  "/products",
  "/how-to-order",
  "/quality",
  "/about",
  "/faq",
  "/contact",
] as const;

export type SeoPageKey =
  | "home"
  | "products"
  | "about"
  | "quality"
  | "faq"
  | "howToOrder"
  | "contact";

const OG_LOCALE: Record<AppLocale, string> = { en: "en_US", ar: "ar_AR" };

export function localeUrl(locale: string, path: string) {
  return `${SITE_URL}/${locale}${path}`;
}

/** hreflang map for one path: every locale plus x-default (English). */
export function languageAlternates(path: string) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localeUrl(l, path);
  languages["x-default"] = localeUrl(routing.defaultLocale, path);
  return languages;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  siteName,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  siteName: string;
}): Metadata {
  const url = localeUrl(locale, path);
  const ogLocale = OG_LOCALE[locale as AppLocale] ?? OG_LOCALE.en;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName,
      locale: ogLocale,
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== ogLocale),
      images: [{ url: image, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Metadata for a page whose title and description live in messages under seo.pages.<key>. */
export async function pageMetadata(
  locale: string,
  key: SeoPageKey,
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "seo" });
  return buildMetadata({
    locale,
    path,
    title: t(`pages.${key}.title`),
    description: t(`pages.${key}.description`),
    imageAlt: t("alt.rangeWide"),
    siteName: t("siteName"),
  });
}
