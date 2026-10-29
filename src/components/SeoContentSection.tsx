import Link from "next/link";
import { TRANSLATIONS, type Language } from "@/data/translations";
import { BFSG_LOCALIZED_SLUGS } from "@/data/bfsgTranslations";
import { SITE_URL } from "@/config/site";
import ScrollToTop from "@/components/ScrollToTop";

type SeoContentSectionProps = {
  lang: Language;
  pageUrl: string;
};

export default function SeoContentSection({ lang, pageUrl }: SeoContentSectionProps) {
  const t = TRANSLATIONS[lang];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: t.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t.nav.appName,
    url: pageUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    inLanguage: lang,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    description: t.seo.description,
    featureList: [
      "Client-side GPSR label generation",
      "Multilingual safety warning output",
      "Thermal PDF export with exact dimensions",
      "Marketplace PNG and compliance text export",
    ],
  };

  return (
    <section className="mt-10 space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-xl font-semibold text-slate-100">{t.guideTitle}</h2>
      <div className="space-y-4 text-sm leading-7 text-slate-300 md:text-base">
        {t.guideParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-100">FAQ</h3>
        <div className="space-y-2">
          {t.faq.map((item) => (
            <details key={item.question} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
              <summary className="cursor-pointer text-sm font-medium text-slate-100 md:text-base">
                {item.question}
              </summary>
              <p className="mt-2 text-sm text-slate-300">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <p className="rounded-lg border border-amber-600/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
        {t.legalDisclaimer}
      </p>
      <p className="text-sm text-slate-300">
        Need an accessibility declaration too? Open the{" "}
        <Link href={`/${lang}/${BFSG_LOCALIZED_SLUGS[lang]}`} className="text-indigo-300 underline underline-offset-2">
          BFSG / EAA Statement Generator
        </Link>
        .
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: t.nav.appName, item: pageUrl },
            ],
          }),
        }}
      />
      <ScrollToTop />
    </section>
  );
}
