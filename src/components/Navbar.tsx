import Link from "next/link";
import { Languages, ShieldCheck } from "lucide-react";
import { BFSG_LOCALIZED_SLUGS } from "@/data/bfsgTranslations";
import { LOCALIZED_SLUGS, SUPPORTED_LANGUAGES, TRANSLATIONS, type Language } from "@/data/translations";

type NavbarProps = {
  lang: Language;
  pathByLanguage?: Record<Language, string>;
  activeTool?: "gpsr" | "bfsg";
};

export default function Navbar({ lang, pathByLanguage, activeTool = "gpsr" }: NavbarProps) {
  const hrefByLang: Record<Language, string> =
    pathByLanguage ??
    {
      en: `/en/${LOCALIZED_SLUGS.en}`,
      de: `/de/${LOCALIZED_SLUGS.de}`,
      fr: `/fr/${LOCALIZED_SLUGS.fr}`,
      es: `/es/${LOCALIZED_SLUGS.es}`,
    };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-6">
        <Link href={hrefByLang[lang]} className="flex items-center gap-2 text-slate-100">
          <ShieldCheck className="h-5 w-5 text-indigo-400" />
          <span className="text-sm font-semibold tracking-wide md:text-base">
            {TRANSLATIONS[lang].nav.appName}
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-2 text-xs text-slate-300 md:gap-3 md:text-sm">
            <Link
              href={`/${lang}/${LOCALIZED_SLUGS[lang]}`}
              className={`rounded-md border px-3 py-1.5 ${
                activeTool === "gpsr"
                  ? "border-indigo-500/60 bg-indigo-500/20 text-white"
                  : "border-slate-800 bg-slate-900/60 hover:border-indigo-500/50 hover:text-white"
              }`}
            >
              GPSR Label Generator
            </Link>
            <Link
              href={`/${lang}/${BFSG_LOCALIZED_SLUGS[lang]}`}
              className={`rounded-md border px-3 py-1.5 ${
                activeTool === "bfsg"
                  ? "border-indigo-500/60 bg-indigo-500/20 text-white"
                  : "border-slate-800 bg-slate-900/60 hover:border-indigo-500/50 hover:text-white"
              }`}
            >
              {TRANSLATIONS[lang].nav.sisterTool}
            </Link>
          </nav>

          <div className="flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/70 px-2 py-1.5 text-xs text-slate-300">
            <Languages className="h-3.5 w-3.5 text-indigo-400" />
            {SUPPORTED_LANGUAGES.map((locale, index) => {
              const isActive = locale === lang;
              const localeLabel = TRANSLATIONS[locale].languageLabel;
              return (
                <span key={locale} className="flex items-center gap-2">
                  {index > 0 ? <span className="text-slate-600">|</span> : null}
                  <Link
                    href={hrefByLang[locale]}
                    className={isActive ? "font-semibold text-white" : "hover:text-white"}
                    aria-label={`Switch to ${localeLabel}`}
                    title={localeLabel}
                  >
                    <span className="md:hidden">{locale.toUpperCase()}</span>
                    <span className="hidden md:inline">{localeLabel}</span>
                  </Link>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
