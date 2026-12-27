import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/faq">) {
  const { locale } = await params;
  return pageMetadata(locale, "faq", "/faq");
}

export default function FaqPage() {
  const t = useTranslations("faq");
  const tc = useTranslations("common");
  const items = t.raw("items") as { q: string; a: string }[];
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="px-4 pt-14 pb-24 md:pt-20">
      <JsonLd data={faqData} />
      <div className="mx-auto max-w-3xl">
        <span className="inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
          {t("eyebrow")}
        </span>
        <h1 className="mt-6 font-display text-4xl font-medium text-ink md:text-5xl">
          {t("heading")}
        </h1>

        <div className="mt-12 flex flex-col gap-4">
          {items.map((item, i) => (
            <Reveal key={i}>
              <div className="lift rounded-[1.75rem] glass-strong p-6 sm:p-7">
                <h3 className="font-display text-lg font-medium text-ink">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.a}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Link
          href="/contact"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-electric-blue px-6 py-3.5 text-sm font-semibold text-on-accent shadow-[0_10px_30px_rgb(var(--accent-rgb)/0.4)] transition-transform hover:scale-[1.03]"
        >
          {tc("rfqButton")}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
