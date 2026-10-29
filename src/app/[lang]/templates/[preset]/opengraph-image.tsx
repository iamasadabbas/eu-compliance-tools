import { ImageResponse } from "next/og";
import { PRESETS, isPresetSlug } from "@/data/presets";
import { isLanguage } from "@/data/translations";
import { SITE_NAME } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE_NAME} template preview`;

type Props = {
  params: Promise<{ lang: string; preset: string }>;
};

export default async function OpenGraphImage({ params }: Props) {
  const { lang, preset } = await params;
  const resolvedLang = isLanguage(lang) ? lang : "en";
  const resolvedPreset = isPresetSlug(preset) ? preset : "etsy-handmade-jewelry-crafts";
  const locale = PRESETS[resolvedPreset].locale[resolvedLang];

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
        <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1 }}>{locale.shortLabel}</div>
        <div style={{ fontSize: 28, color: "#e2e8f0", marginTop: 10 }}>GPSR Industry Template</div>
        <div style={{ fontSize: 22, color: "#cbd5e1", marginTop: 24, lineHeight: 1.35 }}>
          {locale.description}
        </div>
      </div>
    ),
    size,
  );
}
