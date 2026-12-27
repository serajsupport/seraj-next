import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { PRODUCTS, getProduct } from "@/data/products";
import { ProductStory } from "@/components/product-story";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL, buildMetadata, localeUrl } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PRODUCTS.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/products/[slug]">) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  const t = await getTranslations({ locale, namespace: `products.${slug}` });
  const ts = await getTranslations({ locale, namespace: "seo" });
  return buildMetadata({
    locale,
    path: `/products/${slug}`,
    title: `${t("name")} | ${ts("siteName")}`,
    description: t("metaDescription"),
    image: `/products/${slug}.jpg`,
    imageAlt: ts(`alt.products.${slug}`),
    siteName: ts("siteName"),
  });
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/[locale]/products/[slug]">) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: `products.${slug}` });
  const productData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t("name"),
    description: t("description"),
    url: localeUrl(locale, `/products/${slug}`),
    image: [
      `${SITE_URL}/products/${slug}.jpg`,
      `${SITE_URL}/products/${slug}-end.jpg`,
    ],
    countryOfOrigin: { "@type": "Country", name: "Afghanistan" },
    category: "Wholesale food ingredients",
  };

  return (
    <>
      <JsonLd data={productData} />
      <ProductStory slug={product.slug} />
    </>
  );
}
