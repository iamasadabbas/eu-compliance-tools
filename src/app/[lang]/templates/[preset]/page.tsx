import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import GpsrGenerator from "@/components/GpsrGenerator";
import Navbar from "@/components/Navbar";
import TemplateSeoSchema from "@/components/TemplateSeoSchema";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { PRESETS, PRESET_SLUGS, getPresetFormData, isPresetSlug, type PresetSlug } from "@/data/presets";
import { LOCALIZED_SLUGS, TRANSLATIONS, isLanguage, type Language } from "@/data/translations";

type TemplatePageProps = {
  params: Promise<{ lang: string; preset: string }>;
};


const OG_LOCALE_BY_LANG: Record<Language, string> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
};

function getLocalizedPresetPathMap(preset: PresetSlug): Record<Language, string> {
  return {
    en: `/en/templates/${preset}`,
    de: `/de/templates/${preset}`,
    fr: `/fr/templates/${preset}`,
    es: `/es/templates/${preset}`,
  };
}

export const instant = false;

export function generateStaticParams() {
  const params: Array<{ lang: Language; preset: PresetSlug }> = [];
  for (const lang of ["en", "de", "fr", "es"] as const) {
    for (const preset of PRESET_SLUGS) {
      params.push({ lang, preset });
    }
  }
  return params;
}

export async function generateMetadata({ params }: TemplatePageProps): Promise<Metadata> {
  const { lang, preset } = await params;
  if (!isLanguage(lang) || !isPresetSlug(preset)) {
    return {};
  }

  const presetData = PRESETS[preset].locale[lang];
  const pathname = `/${lang}/templates/${preset}`;
  const keywords = [
    presetData.title,
    presetData.shortLabel,
    `${presetData.shortLabel} GPSR`,
    `${presetData.shortLabel} compliance label`,
    preset.replaceAll("-", " "),
  ];

  return {
    title: presetData.title,
    description: presetData.description,
    keywords,
    alternates: {
      canonical: `${SITE_URL}${pathname}`,
      languages: {
        en: `${SITE_URL}/en/templates/${preset}`,
        de: `${SITE_URL}/de/templates/${preset}`,
        fr: `${SITE_URL}/fr/templates/${preset}`,
        es: `${SITE_URL}/es/templates/${preset}`,
        "x-default": `${SITE_URL}/en/templates/${preset}`,
      },
    },
    openGraph: {
      title: presetData.title,
      description: presetData.description,
      url: `${SITE_URL}${pathname}`,
      siteName: SITE_NAME,
      locale: OG_LOCALE_BY_LANG[lang],
      alternateLocale: Object.entries(OG_LOCALE_BY_LANG)
        .filter(([localeLang]) => localeLang !== lang)
        .map(([, locale]) => locale),
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: presetData.title,
      description: presetData.description,
    },
  };
}

export default async function PresetTemplatePage({ params }: TemplatePageProps) {
  const { lang, preset } = await params;
  if (!isLanguage(lang) || !isPresetSlug(preset)) {
    notFound();
  }

  const presetConfig = PRESETS[preset];
  const locale = presetConfig.locale[lang];
  const pathByLanguage = getLocalizedPresetPathMap(preset);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar lang={lang} pathByLanguage={pathByLanguage} activeTool="gpsr" />
      <main id="main-content" lang={lang} className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
        <AdSlot variant="banner" className="mb-6" />

        {/* Breadcrumb back-link */}
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-slate-400">
          <Link href={`/${lang}/${LOCALIZED_SLUGS[lang]}`} className="hover:text-indigo-300">
            ← {TRANSLATIONS[lang].nav.appName}
          </Link>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Industry Templates</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">{locale.shortLabel}</span>
        </nav>

        <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h1 className="text-2xl font-bold text-slate-100 md:text-3xl">{locale.title}</h1>
          <p className="mt-2 text-sm text-slate-300 md:text-base">{locale.description}</p>
        </section>

        <GpsrGenerator lang={lang} initialFormData={getPresetFormData(preset)} />

        <section className="mt-8 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold text-slate-100">{locale.guideTitle}</h2>
          <div className="space-y-4 text-sm leading-7 text-slate-300 md:text-base">
            {presetConfig.guideParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>
        <TemplateSeoSchema
          lang={lang}
          preset={preset}
          title={locale.title}
          description={locale.description}
          pageUrl={`${SITE_URL}/${lang}/templates/${preset}`}
        />
      </main>
    </div>
  );
}
