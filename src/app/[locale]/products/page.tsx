import { useTranslations } from "next-intl";
import { GroveBrowser } from "@/components/grove-browser";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/products">) {
  const { locale } = await params;
  return pageMetadata(locale, "products", "/products");
}

export default function ProductsPage() {
  const t = useTranslations("products");

  return (
    <section className="px-4 pt-14 pb-24 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-4xl font-medium text-ink md:text-5xl">
            {t("heading")}
          </h1>
          <p className="mt-3 text-ink-soft">{t("subheading")}</p>
        </div>
        <div className="mt-14 md:mt-20">
          <GroveBrowser />
        </div>
      </div>
    </section>
  );
}
