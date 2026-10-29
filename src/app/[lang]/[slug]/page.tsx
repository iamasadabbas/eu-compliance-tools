import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import BfsgGenerator from "@/components/BfsgGenerator";
import BfsgSeoContentSection from "@/components/BfsgSeoContentSection";
import GpsrGenerator from "@/components/GpsrGenerator";
import IndustryTemplatesGrid from "@/components/IndustryTemplatesGrid";
import Navbar from "@/components/Navbar";
import SeoContentSection from "@/components/SeoContentSection";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { BFSG_LOCALIZED_SLUGS, BFSG_TRANSLATIONS } from "@/data/bfsgTranslations";
import { LOCALIZED_SLUGS, SUPPORTED_LANGUAGES, TRANSLATIONS, isLanguage, type Language } from "@/data/translations";

type PageProps = {
  params: Promise<{ lang: string; slug: string }>;
};


const OG_LOCALE_BY_LANG: Record<Language, string> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
};

function getToolType(lang: Language, slug: string): "gpsr" | "bfsg" | null {
  if (slug === LOCALIZED_SLUGS[lang]) {
    return "gpsr";
  }
  if (slug === BFSG_LOCALIZED_SLUGS[lang]) {
    return "bfsg";
  }
  return null;
}

export const instant = false;

export function generateStaticParams() {
  const params: Array<{ lang: Language; slug: string }> = [];
  for (const lang of SUPPORTED_LANGUAGES) {
    params.push({ lang, slug: LOCALIZED_SLUGS[lang] });
    params.push({ lang, slug: BFSG_LOCALIZED_SLUGS[lang] });
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) {
    return {};
  }

  const tool = getToolType(lang, slug);
  if (!tool) {
    return {};
  }

  const pathname = `/${lang}/${slug}`;
  const seo = tool === "gpsr" ? TRANSLATIONS[lang].seo : BFSG_TRANSLATIONS[lang].seo;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: `${SITE_URL}${pathname}`,
      languages: {
        en: `${SITE_URL}/en/${tool === "gpsr" ? LOCALIZED_SLUGS.en : BFSG_LOCALIZED_SLUGS.en}`,
        de: `${SITE_URL}/de/${tool === "gpsr" ? LOCALIZED_SLUGS.de : BFSG_LOCALIZED_SLUGS.de}`,
        fr: `${SITE_URL}/fr/${tool === "gpsr" ? LOCALIZED_SLUGS.fr : BFSG_LOCALIZED_SLUGS.fr}`,
        es: `${SITE_URL}/es/${tool === "gpsr" ? LOCALIZED_SLUGS.es : BFSG_LOCALIZED_SLUGS.es}`,
        "x-default": `${SITE_URL}/en/${tool === "gpsr" ? LOCALIZED_SLUGS.en : BFSG_LOCALIZED_SLUGS.en}`,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${SITE_URL}${pathname}`,
      siteName: SITE_NAME,
      locale: OG_LOCALE_BY_LANG[lang],
      alternateLocale: Object.entries(OG_LOCALE_BY_LANG)
        .filter(([localeLang]) => localeLang !== lang)
        .map(([, locale]) => locale),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function LocalizedToolPage({ params }: PageProps) {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) {
    notFound();
  }

  const tool = getToolType(lang, slug);
  if (!tool) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/${lang}/${slug}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar lang={lang} activeTool={tool} />
      <main id="main-content" lang={lang} className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <AdSlot variant="banner" className="mb-6" />

        {tool === "gpsr" ? (
          <>
            <GpsrGenerator lang={lang} />
            <section id="industry-templates">
              <IndustryTemplatesGrid lang={lang} />
            </section>
            <SeoContentSection lang={lang} pageUrl={pageUrl} />
          </>
        ) : (
          <>
            <BfsgGenerator lang={lang} />
            <BfsgSeoContentSection lang={lang} pageUrl={pageUrl} />
          </>
        )}
      </main>
    </div>
  );
}
