import Link from "next/link";
import { PRESET_SLUGS, PRESETS } from "@/data/presets";
import { type Language } from "@/data/translations";

type IndustryTemplatesGridProps = {
  lang: Language;
};

export default function IndustryTemplatesGrid({ lang }: IndustryTemplatesGridProps) {
  return (
    <section className="mt-8 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-xl font-semibold text-slate-100">Industry Templates</h2>
      <p className="text-sm text-slate-300">
        Use niche presets to pre-load safety warnings, symbols, and output structure for common product categories.
      </p>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {PRESET_SLUGS.map((slug) => {
          const item = PRESETS[slug];
          return (
            <Link
              key={slug}
              href={`/${lang}/templates/${slug}`}
              className="rounded-xl border border-slate-700 bg-slate-950/70 p-4 transition hover:border-indigo-500/60"
            >
              <h3 className="text-sm font-semibold text-slate-100">{item.locale[lang].shortLabel}</h3>
              <p className="mt-2 text-xs text-slate-300">{item.locale[lang].description}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
