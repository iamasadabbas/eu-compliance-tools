"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import { BFSG_LOCALIZED_SLUGS } from "@/data/bfsgTranslations";
import { PRESETS, PRESET_SLUGS } from "@/data/presets";
import { LOCALIZED_SLUGS, SUPPORTED_LANGUAGES, type Language } from "@/data/translations";

const TOP_PRESETS = PRESET_SLUGS.slice(0, 3);

const COPY: Record<
  Language,
  {
    title: string;
    body: string;
    gpsr: string;
    gpsrDesc: string;
    bfsg: string;
    bfsgDesc: string;
    presets: string;
  }
> = {
  en: {
    title: "Page not found",
    body: "The page you requested is unavailable. Continue with our two main compliance tools or open high-traffic industry preset pages.",
    gpsr: "GPSR Label Generator",
    gpsrDesc: "Generate multilingual EU GPSR labels, images, and text blocks.",
    bfsg: "BFSG / EAA Statement Generator",
    bfsgDesc: "Create accessibility statements with export-ready HTML, text, and PDF.",
    presets: "Top Industry Presets",
  },
  de: {
    title: "Seite nicht gefunden",
    body: "Die angeforderte Seite ist nicht verfuegbar. Wechseln Sie zu unseren Compliance-Tools oder zu den beliebtesten Branchenvorlagen.",
    gpsr: "GPSR Etiketten Generator",
    gpsrDesc: "Erstellen Sie mehrsprachige EU-GPSR-Etiketten, Bilder und Textbloecke.",
    bfsg: "BFSG / EAA Erklaerungs-Generator",
    bfsgDesc: "Erstellen Sie Barrierefreiheitserklaerungen mit HTML-, Text- und PDF-Export.",
    presets: "Top-Branchenvorlagen",
  },
  fr: {
    title: "Page introuvable",
    body: "La page demandee est indisponible. Continuez avec nos outils de conformite ou les modeles sectoriels les plus consultes.",
    gpsr: "Generateur d'etiquettes GPSR",
    gpsrDesc: "Generez des etiquettes GPSR multilingues, images et blocs texte.",
    bfsg: "Generateur declaration BFSG / EAA",
    bfsgDesc: "Creez des declarations d'accessibilite avec export HTML, texte et PDF.",
    presets: "Modeles sectoriels principaux",
  },
  es: {
    title: "Pagina no encontrada",
    body: "La pagina solicitada no esta disponible. Continua con nuestras herramientas de cumplimiento o con las plantillas sectoriales principales.",
    gpsr: "Generador de etiquetas GPSR",
    gpsrDesc: "Genera etiquetas GPSR multilingues, imagenes y bloques de texto.",
    bfsg: "Generador BFSG / EAA",
    bfsgDesc: "Crea declaraciones de accesibilidad con exportacion HTML, texto y PDF.",
    presets: "Plantillas sectoriales destacadas",
  },
};

function getActiveLanguage(pathname: string): Language {
  const segment = pathname.split("/")[1];
  if (segment && SUPPORTED_LANGUAGES.includes(segment as Language)) {
    return segment as Language;
  }
  return "en";
}

export default function NotFound() {
  const pathname = usePathname();
  const lang = getActiveLanguage(pathname);
  const copy = COPY[lang];

  return (
    <>
      <Navbar lang={lang} />
      <main lang={lang} id="main-content" className="mx-auto min-h-[70vh] w-full max-w-5xl px-4 py-16 text-slate-200 md:px-6">
      <h1 className="text-3xl font-bold text-slate-100">{copy.title}</h1>
      <p className="mt-3 max-w-2xl text-slate-300">{copy.body}</p>

      <section className="mt-8 grid gap-3 md:grid-cols-2">
        <Link
          href={`/${lang}/${LOCALIZED_SLUGS[lang]}`}
          className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 hover:border-indigo-500/60"
        >
          <h2 className="text-base font-semibold text-slate-100">{copy.gpsr}</h2>
          <p className="mt-1 text-sm text-slate-300">{copy.gpsrDesc}</p>
        </Link>
        <Link
          href={`/${lang}/${BFSG_LOCALIZED_SLUGS[lang]}`}
          className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 hover:border-indigo-500/60"
        >
          <h2 className="text-base font-semibold text-slate-100">{copy.bfsg}</h2>
          <p className="mt-1 text-sm text-slate-300">{copy.bfsgDesc}</p>
        </Link>
      </section>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h3 className="text-lg font-semibold text-slate-100">{copy.presets}</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-3">
          {TOP_PRESETS.map((preset) => (
            <Link
              key={preset}
              href={`/${lang}/templates/${preset}`}
              className="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-200 hover:border-indigo-500/60"
            >
              {PRESETS[preset]?.locale[lang]?.shortLabel || preset}
            </Link>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}
