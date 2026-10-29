import { ImageResponse } from "next/og";
import { BFSG_LOCALIZED_SLUGS, BFSG_TRANSLATIONS } from "@/data/bfsgTranslations";
import { LOCALIZED_SLUGS, TRANSLATIONS, isLanguage } from "@/data/translations";
import { SITE_NAME } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE_NAME} tool preview`;

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export default async function OpenGraphImage({ params }: Props) {
  const { lang, slug } = await params;
  const resolvedLang = isLanguage(lang) ? lang : "en";
  const isGpsr = slug === LOCALIZED_SLUGS[resolvedLang];
  const isBfsg = slug === BFSG_LOCALIZED_SLUGS[resolvedLang];

  const title = isGpsr
    ? TRANSLATIONS[resolvedLang].heroTitle
    : isBfsg
      ? BFSG_TRANSLATIONS[resolvedLang].heroTitle
      : SITE_NAME;
  const subtitle = isGpsr
    ? TRANSLATIONS[resolvedLang].heroSubtitle
    : isBfsg
      ? BFSG_TRANSLATIONS[resolvedLang].heroSubtitle
      : "EU compliance tooling";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#020617",
          color: "#f8fafc",
          padding: 64,
          fontFamily: "Arial",
        }}
      >
        <div style={{ fontSize: 30, color: "#818cf8", marginBottom: 20 }}>{SITE_NAME}</div>
        <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 22, color: "#cbd5e1", marginTop: 24, lineHeight: 1.35 }}>{subtitle}</div>
      </div>
    ),
    size,
  );
}
