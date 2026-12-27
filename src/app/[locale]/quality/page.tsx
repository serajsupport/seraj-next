import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FeatureImage } from "@/components/feature-image";
import { Reveal } from "@/components/reveal";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/quality">) {
  const { locale } = await params;
  return pageMetadata(locale, "quality", "/quality");
}

export default function QualityPage() {
  const t = useTranslations("quality");
  const tc = useTranslations("common");
  const talt = useTranslations("seo.alt");
  const spotItems = t.raw("spotItems") as string[];

  return (
    <section className="px-4 pt-14 pb-24 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div>
          <Reveal>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
              {t("eyebrow")}
            </span>
            <h1 className="mt-6 font-display text-4xl font-medium text-ink md:text-5xl">
              {t("heading")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {t("text")}
            </p>
          </Reveal>

          <FeatureImage
            src="/media/saffron-water.jpg"
            alt={talt("saffronWater")}
            aspect="aspect-[4/3]"
            className="mt-10 lg:hidden"
          />

          <Reveal delay={120}>
            <div className="mt-10 rounded-[2rem] glass-strong p-8 md:p-10">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-electric-blue/15 text-electric-blue">
                  <FlaskConical size={18} />
                </span>
                <p className="font-display text-xl font-medium text-ink">
                  {t("spotHeading")}
                </p>
              </div>
              <ul className="mt-6 flex flex-col gap-4">
                {spotItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-blue" />
                    <span className="text-sm leading-relaxed text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-electric-blue px-6 py-3.5 text-sm font-semibold text-on-accent shadow-[0_10px_30px_rgb(var(--accent-rgb)/0.4)] transition-transform hover:scale-[1.03]"
            >
              {tc("rfqButton")}
              <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <FeatureImage src="/media/saffron-water.jpg" alt={talt("saffronWater")} className="hidden lg:block" />
      </div>
    </section>
  );
}
