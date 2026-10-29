import type { MetadataRoute } from "next";
import { PRESET_SLUGS } from "@/data/presets";
import { BFSG_LOCALIZED_SLUGS } from "@/data/bfsgTranslations";
import { LOCALIZED_SLUGS, SUPPORTED_LANGUAGES } from "@/data/translations";
import { SITE_URL } from "@/config/site";

// Fixed date so every build doesn't mark all pages as freshly modified.
const BUILD_DATE = new Date("2026-10-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedToolPages = SUPPORTED_LANGUAGES.map((lang) => ({
    url: `${SITE_URL}/${lang}/${LOCALIZED_SLUGS[lang]}`,
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const localizedBfsgPages = SUPPORTED_LANGUAGES.map((lang) => ({
    url: `${SITE_URL}/${lang}/${BFSG_LOCALIZED_SLUGS[lang]}`,
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const localizedPresetPages = SUPPORTED_LANGUAGES.flatMap((lang) =>
    PRESET_SLUGS.map((preset) => ({
      url: `${SITE_URL}/${lang}/templates/${preset}`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  const legalPages = ["/privacy-policy", "/terms-of-service", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: BUILD_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...localizedToolPages,
    ...localizedBfsgPages,
    ...localizedPresetPages,
    ...legalPages,
  ];
}
