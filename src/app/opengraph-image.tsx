import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE_NAME} preview`;

export default function OpenGraphImage() {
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
        <div style={{ display: "flex", flexDirection: "column", fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>
          <span>EU Compliance</span>
          <span>Label &amp; Statement Tools</span>
        </div>
        <div style={{ fontSize: 24, color: "#cbd5e1", marginTop: 24 }}>
          GPSR labels, marketplace safety blocks, and BFSG/EAA statements
        </div>
      </div>
    ),
    size,
  );
}
