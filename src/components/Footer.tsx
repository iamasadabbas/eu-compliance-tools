"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BFSG_LOCALIZED_SLUGS } from "@/data/bfsgTranslations";
import { LOCALIZED_SLUGS, SUPPORTED_LANGUAGES, type Language } from "@/data/translations";

function resolveLanguage(pathname: string): Language {
  const segment = pathname.split("/")[1];
  if (SUPPORTED_LANGUAGES.includes(segment as Language)) {
    return segment as Language;
  }
  return "en";
}

export default function Footer() {
  const pathname = usePathname();
  const lang = resolveLanguage(pathname);

  return (
    <footer className="mt-10 border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-400 md:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>GPSR LabelCraft - 100% Client-Side EU Compliance Utilities</p>
          <nav className="flex flex-wrap items-center gap-4">
            <Link href={`/${lang}/${LOCALIZED_SLUGS[lang]}`} className="hover:text-slate-200">
              GPSR Label Generator
            </Link>
            <Link href={`/${lang}/${BFSG_LOCALIZED_SLUGS[lang]}`} className="hover:text-slate-200">
              BFSG / EAA Statement Generator
            </Link>
          </nav>
        </div>

        <nav className="flex flex-wrap items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-slate-200">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="hover:text-slate-200">
            Terms of Service
          </Link>
          <Link href="/contact" className="hover:text-slate-200">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
