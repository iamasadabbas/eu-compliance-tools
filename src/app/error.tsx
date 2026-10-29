"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import { BFSG_LOCALIZED_SLUGS } from "@/data/bfsgTranslations";
import { LOCALIZED_SLUGS, SUPPORTED_LANGUAGES, TRANSLATIONS, type Language } from "@/data/translations";

function getActiveLanguage(pathname: string): Language {
  const segment = pathname.split("/")[1];
  if (SUPPORTED_LANGUAGES.includes(segment as Language)) {
    return segment as Language;
  }
  return "en";
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const lang = getActiveLanguage(pathname);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Navbar lang={lang} />
      <main id="main-content" className="mx-auto min-h-[70vh] w-full max-w-3xl px-4 py-16 text-slate-200 md:px-6">
        <h1 className="text-3xl font-bold text-slate-100">
          {TRANSLATIONS[lang].nav.appName} — Something went wrong
        </h1>
        <p className="mt-3 text-slate-300">
          An unexpected issue occurred while rendering this page. You can retry or open a primary tool route.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Try again
          </button>
          <Link
            href={`/${lang}/${LOCALIZED_SLUGS[lang]}`}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-indigo-500/60"
          >
            Open GPSR Tool
          </Link>
          <Link
            href={`/${lang}/${BFSG_LOCALIZED_SLUGS[lang]}`}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-indigo-500/60"
          >
            Open BFSG/EAA Tool
          </Link>
        </div>
      </main>
    </>
  );
}
