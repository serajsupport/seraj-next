import type { Metadata } from "next";
import {
  Fraunces,
  Inter,
  Reem_Kufi,
  Cairo,
  Cinzel_Decorative,
  Marcellus,
} from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { JsonLd } from "@/components/json-ld";
import { CONTACT, SITE_URL, pageMetadata } from "@/lib/seo";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const reemKufi = Reem_Kufi({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-display-ar",
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-body-ar",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-cinzel",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marcellus",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: "SERAJ",
    ...(await pageMetadata(locale, "home", "")),
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const tf = await getTranslations({ locale, namespace: "footer" });
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "SERAJ",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description: tf("tagline"),
    email: CONTACT.email,
    telephone: CONTACT.phone,
    founder: { "@type": "Person", name: "Seraj Yaqubi" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Istanbul",
      addressCountry: "TR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.email,
      telephone: CONTACT.phone,
      availableLanguage: ["English", "Arabic"],
    },
    sameAs: CONTACT.sameAs,
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${fraunces.variable} ${inter.variable} ${reemKufi.variable} ${cairo.variable} ${cinzelDecorative.variable} ${marcellus.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var p=localStorage.getItem('seraj-palette');if(p==='artdeco'){document.documentElement.setAttribute('data-palette',p);}}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <JsonLd data={organization} />
        <SmoothScroll />
        <div className="bg-mesh" />
        <div className="bg-grain" />
        <NextIntlClientProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
