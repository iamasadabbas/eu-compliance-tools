"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileImage,
  FileText,
  PackageCheck,
  Share2,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  DEFAULT_FORM_DATA,
  COUNTRY_TO_WARNING_LANGUAGE,
  EU_WARNING_PHRASES,
  FORMAT_DIMENSIONS,
  type GpsrFormData,
  type Language,
  type WarningKey,
  type DestinationCountry,
  TRANSLATIONS,
} from "@/data/translations";
import {
  CeMarkIcon,
  FragileIcon,
  KeepAwayFromFireIcon,
  NoUnder3Icon,
  RecyclableIcon,
  WarningTriangleIcon,
  WeeeBinIcon,
} from "@/data/pictograms";

type LabelPreviewAndExportProps = {
  lang: Language;
  formData: GpsrFormData;
};

/** Returns true if the string is a well-formed absolute URL (or empty). */
function isValidUrlOrEmpty(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

type WarningLine = {
  country: DestinationCountry;
  key: WarningKey;
  text: string;
};

function buildWarningLines(destinations: DestinationCountry[], selectedWarnings: WarningKey[]) {
  const lines: WarningLine[] = [];
  for (const country of destinations) {
    const warningLanguage = COUNTRY_TO_WARNING_LANGUAGE[country];
    const phrases = EU_WARNING_PHRASES[warningLanguage];
    if (!phrases) continue;
    for (const key of selectedWarnings) {
      if (phrases[key]) {
        lines.push({ country, key, text: phrases[key] });
      }
    }
  }
  return lines;
}

function buildMarketplaceText(formData: GpsrFormData, warnings: WarningLine[]) {
  const plainWarnings = warnings.map((line) => `[${line.country}] ${line.text}`).join("\n");
  const htmlWarnings = warnings
    .map((line) => `<p><strong>[${line.country}]</strong> ${line.text}</p>`)
    .join("");

  const plainText = [
    "=== PRODUCT SAFETY DISCLOSURE (PLAIN TEXT) ===",
    `Manufacturer: ${formData.manufacturerName}`,
    `Manufacturer Address: ${formData.manufacturerAddress}`,
    `Manufacturer Contact: ${formData.manufacturerContact}`,
    `EU Responsible Person: ${formData.euRpName}`,
    `EU RP Address: ${formData.euRpAddress}`,
    `EU RP Contact: ${formData.euRpContact}`,
    `Product: ${formData.productName}`,
    `Model/Type/Batch/Serial: ${formData.model}`,
    `Technical/Safety URL: ${formData.technicalUrl}`,
    "",
    "Warnings:",
    plainWarnings || "No warnings selected.",
    "",
    "=== PRODUCT SAFETY DISCLOSURE (HTML) ===",
    `<section><h3>Product Safety & GPSR Information</h3><p><strong>Manufacturer:</strong> ${formData.manufacturerName}<br/><strong>Address:</strong> ${formData.manufacturerAddress}<br/><strong>Contact:</strong> ${formData.manufacturerContact}</p><p><strong>EU Responsible Person:</strong> ${formData.euRpName}<br/><strong>Address:</strong> ${formData.euRpAddress}<br/><strong>Contact:</strong> ${formData.euRpContact}</p><p><strong>Product:</strong> ${formData.productName}<br/><strong>Model/Type/Batch/Serial:</strong> ${formData.model}<br/><strong>Technical/Safety File:</strong> <a href="${formData.technicalUrl}" target="_blank" rel="noopener noreferrer">${formData.technicalUrl}</a></p>${htmlWarnings}</section>`,
  ].join("\n");

  return plainText;
}

function buildSharePayload(formData: GpsrFormData): Partial<GpsrFormData> {
  const payload: Partial<GpsrFormData> = {};
  const mutablePayload = payload as Record<keyof GpsrFormData, GpsrFormData[keyof GpsrFormData]>;
  for (const key of Object.keys(DEFAULT_FORM_DATA) as Array<keyof GpsrFormData>) {
    const current = formData[key];
    const base = DEFAULT_FORM_DATA[key];
    if (JSON.stringify(current) !== JSON.stringify(base)) {
      mutablePayload[key] = current;
    }
  }
  return payload;
}

export default function LabelPreviewAndExport({ lang, formData }: LabelPreviewAndExportProps) {
  const labelRef = useRef<HTMLDivElement>(null);
  const mobileOpenButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const mobileCloseButtonRef = useRef<HTMLButtonElement>(null);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackTone, setFeedbackTone] = useState<"success" | "error">("success");
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [exporting, setExporting] = useState<"pdf" | "png" | "copy" | "kit" | null>(null);
  const t = TRANSLATIONS[lang];
  const dimensions = FORMAT_DIMENSIONS[formData.labelFormat];

  const warningLines = useMemo(
    () => buildWarningLines(formData.destinations, formData.selectedWarnings),
    [formData.destinations, formData.selectedWarnings],
  );

  const marketplaceText = useMemo(
    () => buildMarketplaceText(formData, warningLines),
    [formData, warningLines],
  );

  // Marketplace Compliance Readiness Verification
  const readiness = useMemo(() => {
    const checks = [
      {
        id: "mfg",
        label: t.readiness.checks.mfg,
        ok: Boolean(formData.manufacturerName.trim() && formData.manufacturerAddress.trim()),
      },
      {
        id: "mfgContact",
        label: t.readiness.checks.mfgContact,
        ok: Boolean(formData.manufacturerContact.trim()),
      },
      {
        id: "rp",
        label: t.readiness.checks.rp,
        ok: Boolean(formData.euRpName.trim() && formData.euRpAddress.trim() && formData.euRpContact.trim()),
      },
      {
        id: "product",
        label: t.readiness.checks.product,
        ok: Boolean(formData.productName.trim() && formData.model.trim()),
      },
      {
        id: "url",
        label: t.readiness.checks.url,
        ok: Boolean(formData.technicalUrl.trim()),
      },
      {
        id: "warnings",
        label: t.readiness.checks.warnings,
        ok: formData.destinations.length > 0 && formData.selectedWarnings.length > 0,
      },
    ];
    const passed = checks.filter((c) => c.ok).length;
    const score = Math.round((passed / checks.length) * 100);
    return { checks, passed, score, allPassed: score === 100 };
  }, [formData, t.readiness.checks]);

  const isWideThermal = formData.labelFormat === "100x50_thermal";
  const isCompact = formData.labelFormat === "50x30_compact";

  useEffect(() => {
    if (!mobilePreviewOpen || !mobileDialogRef.current) {
      return;
    }
    const dialog = mobileDialogRef.current;
    const previousActiveElement = document.activeElement as HTMLElement | null;
    mobileCloseButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobilePreviewOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        "button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    dialog.addEventListener("keydown", onKeyDown);
    return () => {
      dialog.removeEventListener("keydown", onKeyDown);
      if (previousActiveElement && typeof previousActiveElement.focus === "function") {
        previousActiveElement.focus();
      } else {
        mobileOpenButtonRef.current?.focus();
      }
    };
  }, [mobilePreviewOpen]);

  async function getImageDataUrl(pixelRatio: number) {
    if (!labelRef.current) {
      throw new Error("Label element not available.");
    }
    return toPng(labelRef.current, {
      cacheBust: true,
      pixelRatio,
      backgroundColor: "#ffffff",
    });
  }

  const urlError = !isValidUrlOrEmpty(formData.technicalUrl)
    ? "Technical/Safety URL appears invalid. Please enter a full https:// URL before exporting."
    : null;

  async function downloadPdf() {
    if (exporting) return;
    if (urlError) { setTransientFeedback(urlError, "error"); return; }
    setExporting("pdf");
    try {
      const imageDataUrl = await getImageDataUrl(3);
      const { width, height } = dimensions.mm;
      const orientation = width > height ? "landscape" : "portrait";
      const pdf = new jsPDF({
        orientation,
        unit: "mm",
        format: [width, height],
        compress: true,
      });
      pdf.addImage(imageDataUrl, "PNG", 0, 0, width, height, undefined, "FAST");
      pdf.save(`gpsr-label-${formData.labelFormat}.pdf`);
      setTransientFeedback("Print-ready thermal PDF downloaded.", "success");
    } catch {
      setTransientFeedback("PDF export failed. Please try again.", "error");
    } finally {
      setExporting(null);
    }
  }

  async function downloadPng() {
    if (exporting) return;
    if (urlError) { setTransientFeedback(urlError, "error"); return; }
    setExporting("png");
    try {
      const imageDataUrl = await getImageDataUrl(3);
      const anchor = document.createElement("a");
      anchor.href = imageDataUrl;
      anchor.download = `gpsr-marketplace-image-${formData.labelFormat}.png`;
      anchor.click();
      setTransientFeedback("Amazon/Etsy listing PNG downloaded.", "success");
    } catch {
      setTransientFeedback("PNG export failed. Please try again.", "error");
    } finally {
      setExporting(null);
    }
  }

  async function copyMarketplaceBlock() {
    if (exporting) return;
    setExporting("copy");
    try {
      await navigator.clipboard.writeText(marketplaceText);
      setTransientFeedback(t.actions.copied, "success");
    } catch {
      setTransientFeedback("Clipboard copy failed. Please copy manually.", "error");
    } finally {
      setExporting(null);
    }
  }

  async function shareConfig() {
    try {
      const compact = buildSharePayload(formData);
      const serialized = encodeURIComponent(JSON.stringify(compact));
      const shareUrl = `${window.location.origin}${window.location.pathname}#cfg=${serialized}`;
      await navigator.clipboard.writeText(shareUrl);
      setTransientFeedback("Share link copied! Send to your supplier or prep center.", "success");
    } catch {
      setTransientFeedback("Failed to copy share link.", "error");
    }
  }

  async function downloadCompleteKit() {
    if (exporting) return;
    if (urlError) { setTransientFeedback(urlError, "error"); return; }
    setExporting("kit");
    const results: string[] = [];
    try {
      const imageDataUrl = await getImageDataUrl(3);
      // PDF
      try {
        const { width, height } = dimensions.mm;
        const orientation = width > height ? "landscape" : "portrait";
        const pdf = new jsPDF({ orientation, unit: "mm", format: [width, height], compress: true });
        pdf.addImage(imageDataUrl, "PNG", 0, 0, width, height, undefined, "FAST");
        pdf.save(`gpsr-label-${formData.labelFormat}.pdf`);
        results.push("PDF");
      } catch { /* continue */ }
      // PNG
      try {
        const anchor = document.createElement("a");
        anchor.href = imageDataUrl;
        anchor.download = `gpsr-marketplace-image-${formData.labelFormat}.png`;
        anchor.click();
        results.push("PNG");
      } catch { /* continue */ }
      // Copy text
      try {
        await navigator.clipboard.writeText(marketplaceText);
        results.push("Text");
      } catch { /* continue */ }
      setTransientFeedback(
        results.length > 0
          ? `Kit exported: ${results.join(" + ")} ready.`
          : "Export failed. Please try individual buttons.",
        results.length > 0 ? "success" : "error",
      );
    } catch {
      setTransientFeedback("Kit export failed. Please try again.", "error");
    } finally {
      setExporting(null);
    }
  }

  function setTransientFeedback(message: string, tone: "success" | "error") {
    setFeedbackTone(tone);
    setFeedbackMessage(message);
    window.setTimeout(() => setFeedbackMessage(""), 3500);
  }

  // Active Symbols List
  const activeSymbols = [
    <WarningTriangleIcon key="warn" className={isCompact ? "h-6 w-6" : "h-7 w-7"} />,
    formData.symbols.ce ? (
      <CeMarkIcon key="ce" className={isCompact ? "h-6 w-10" : "h-7 w-12"} />
    ) : null,
    formData.symbols.weee ? (
      <WeeeBinIcon key="weee" className={isCompact ? "h-6 w-6" : "h-7 w-7"} />
    ) : null,
    formData.symbols.age03 ? (
      <NoUnder3Icon key="age" className={isCompact ? "h-6 w-6" : "h-7 w-7"} />
    ) : null,
    formData.symbols.fire ? (
      <KeepAwayFromFireIcon key="fire" className={isCompact ? "h-6 w-6" : "h-7 w-7"} />
    ) : null,
    formData.symbols.fragile ? (
      <FragileIcon key="fragile" className={isCompact ? "h-6 w-6" : "h-7 w-7"} />
    ) : null,
    formData.symbols.recyclable ? (
      <RecyclableIcon key="recycle" className={isCompact ? "h-6 w-6" : "h-7 w-7"} />
    ) : null,
  ].filter(Boolean);

  const previewContent = (
    <div className="space-y-4">
      {/* Marketplace Compliance Readiness Widget */}
      <div className="rounded-xl border border-slate-700 bg-slate-900/90 p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {readiness.allPassed ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 text-amber-400" />
            )}
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-200">
              {t.readiness.title}
            </span>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-bold ${
              readiness.allPassed
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {readiness.score}% Ready
          </span>
        </div>
        <div className="mt-2 text-[11px] text-slate-300">
          {readiness.allPassed ? (
            <span className="text-emerald-300">
              ✓ {t.readiness.allPassed}
            </span>
          ) : (
            <span>
              {t.readiness.missingPrefix}{" "}
              {readiness.checks
                .filter((c) => !c.ok)
                .map((c) => c.label)
                .join(", ")}
            </span>
          )}
        </div>
      </div>

      {/* Density Notice for small labels */}
      {isCompact && warningLines.length > 5 && (
        <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-[11px] text-indigo-200">
          <strong>Tip:</strong> 50x30mm compact tag is displaying {warningLines.length} warning lines.
          Typography is auto-condensed to preserve print legibility.
        </div>
      )}

      {/* Live Label Canvas */}
      <div className="overflow-auto rounded-xl border border-slate-700 bg-slate-950 p-3">
        <div
          ref={labelRef}
          className="mx-auto overflow-hidden rounded bg-white text-black shadow-lg"
          style={{
            width: `${dimensions.canvas.width}px`,
            minHeight: `${dimensions.canvas.height}px`,
            padding: isCompact ? "8px" : "12px",
            fontSize: isCompact ? "9px" : "11px",
            lineHeight: isCompact ? "1.2" : "1.3",
          }}
        >
          {isWideThermal ? (
            /* 100x50 Thermal Landscape 2-Column Layout */
            <div className="grid h-full grid-cols-[1.1fr_0.9fr] gap-2">
              <div className="space-y-1.5">
                <div className="rounded border border-black p-1.5">
                  <div className="text-[9px] font-bold uppercase tracking-wide">
                    {t.preview.manufacturer}
                  </div>
                  <p className="font-semibold">{formData.manufacturerName || "-"}</p>
                  <p>{formData.manufacturerAddress || "-"}</p>
                  <p className="break-all">{formData.manufacturerContact || "-"}</p>
                </div>

                <div className="rounded border border-black p-1.5">
                  <div className="text-[9px] font-bold uppercase tracking-wide">{t.preview.euRp}</div>
                  <p className="font-semibold">{formData.euRpName || "-"}</p>
                  <p>{formData.euRpAddress || "-"}</p>
                  <p className="break-all">{formData.euRpContact || "-"}</p>
                </div>

                <div className="rounded border border-black p-1.5">
                  <div className="text-[9px] font-bold uppercase tracking-wide">
                    {t.preview.product}
                  </div>
                  <p className="font-semibold">{formData.productName || "-"}</p>
                  <p className="text-[9px]">{formData.model || "-"}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-1.5">
                <div className="flex items-center gap-2 rounded border border-black p-1.5">
                  <QRCodeSVG
                    value={formData.technicalUrl || "https://gpsr-labelcraft.com"}
                    size={64}
                    fgColor="#000000"
                    bgColor="#ffffff"
                    level="M"
                    includeMargin={false}
                  />
                  <div className="min-w-0 flex-1 text-[8.5px]">
                    <div className="font-bold uppercase">Safety Documentation</div>
                    <p className="break-all text-[8px] text-gray-700">
                      {formData.technicalUrl || "https://..."}
                    </p>
                    <p className="text-[7.5px] text-gray-500">{t.preview.qrCaption}</p>
                  </div>
                </div>

                <div className="flex-1 rounded border border-black p-1.5">
                  <div className="mb-0.5 text-[9px] font-bold uppercase tracking-wide">
                    {t.preview.warnings}
                  </div>
                  <div className="max-h-[95px] space-y-0.5 overflow-hidden text-[8.5px]">
                    {warningLines.length > 0 ? (
                      warningLines.map((line, index) => (
                        <p key={`${line.country}-${line.key}-${index}`}>
                          <span className="font-bold">[{line.country}]</span> {line.text}
                        </p>
                      ))
                    ) : (
                      <p>-</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-around rounded border border-black p-1">
                  {activeSymbols}
                </div>
              </div>
            </div>
          ) : (
            /* Standard Vertical Layout (4x6 Thermal, Compact, Amazon Square) */
            <div className="flex h-full flex-col justify-between gap-1.5">
              <div className="rounded border border-black p-1.5">
                <div className="text-[9.5px] font-bold uppercase tracking-wide">
                  {t.preview.manufacturer}
                </div>
                <p className="font-semibold">{formData.manufacturerName || "-"}</p>
                <p>{formData.manufacturerAddress || "-"}</p>
                <p className="break-all">{formData.manufacturerContact || "-"}</p>
              </div>

              <div className="rounded border border-black p-1.5">
                <div className="text-[9.5px] font-bold uppercase tracking-wide">{t.preview.euRp}</div>
                <p className="font-semibold">{formData.euRpName || "-"}</p>
                <p>{formData.euRpAddress || "-"}</p>
                <p className="break-all">{formData.euRpContact || "-"}</p>
              </div>

              <div className="grid grid-cols-[1fr_auto] gap-2 rounded border border-black p-1.5">
                <div>
                  <div className="text-[9.5px] font-bold uppercase tracking-wide">
                    {t.preview.product}
                  </div>
                  <p className="font-semibold">{formData.productName || "-"}</p>
                  <p>{formData.model || "-"}</p>
                  <p className="break-all text-[8.5px] text-gray-700">
                    {formData.technicalUrl || "-"}
                  </p>
                </div>
                <div className="flex w-[80px] flex-col items-center justify-center rounded border border-black p-1">
                  <QRCodeSVG
                    value={formData.technicalUrl || "https://gpsr-labelcraft.com"}
                    size={isCompact ? 52 : 68}
                    fgColor="#000000"
                    bgColor="#ffffff"
                    level="M"
                    includeMargin={false}
                  />
                  <p className="mt-0.5 text-center text-[7px] leading-tight text-gray-600">
                    Safety File QR
                  </p>
                </div>
              </div>

              <div className="rounded border border-black p-1.5">
                <div className="text-[9.5px] font-bold uppercase tracking-wide">
                  {t.preview.warnings}
                </div>
                <div className="space-y-0.5 text-[8.5px]">
                  {warningLines.length > 0 ? (
                    warningLines.map((line, index) => (
                      <p key={`${line.country}-${line.key}-${index}`}>
                        <span className="font-bold">[{line.country}]</span> {line.text}
                      </p>
                    ))
                  ) : (
                    <p>-</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-around rounded border border-black p-1">
                {activeSymbols}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Export Action Controls */}
      <div className="grid gap-2">
        {/* Complete Kit Primary Action */}
        <button
          type="button"
          disabled={exporting !== null}
          onClick={downloadCompleteKit}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:from-indigo-500 hover:to-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <PackageCheck className="h-4 w-4" />
          {exporting === "kit" ? "Exporting Kit…" : "Download Complete Kit (PDF + PNG + Copy Text)"}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={exporting !== null}
            onClick={downloadPdf}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-indigo-500/60 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            {exporting === "pdf" ? "Exporting…" : "Thermal PDF"}
          </button>
          <button
            type="button"
            disabled={exporting !== null}
            onClick={downloadPng}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-indigo-500/60 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FileImage className="h-3.5 w-3.5" />
            {exporting === "png" ? "Exporting…" : "Listing PNG"}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={exporting !== null}
            onClick={copyMarketplaceBlock}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-indigo-500/60 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FileText className="h-3.5 w-3.5" />
            {exporting === "copy" ? "Copying…" : "Copy Text Block"}
          </button>
          <button
            type="button"
            onClick={shareConfig}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-300 transition hover:border-indigo-400"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share with Supplier
          </button>
        </div>

        {urlError && (
          <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-center text-xs text-rose-300">
            {urlError}
          </p>
        )}
        {feedbackMessage && (
          <p
            className={`text-center text-xs font-medium ${
              feedbackTone === "success" ? "text-emerald-300" : "text-rose-300"
            }`}
          >
            {feedbackMessage}
          </p>
        )}

        <p className="text-center text-[11px] text-slate-400">
          Zero server uploads. PDF is calibrated for thermal roll printers; PNG is sized for Amazon/Etsy listing slots.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl lg:block">
        <h2 className="mb-3 text-lg font-semibold text-slate-100">{t.preview.title}</h2>
        <div className="sticky top-20">{previewContent}</div>
      </div>

      {/* Mobile Sticky Bar & Drawer */}
      <div className="lg:hidden">
        <p className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs text-slate-300">
          Live preview, marketplace checks, and exports available below.
        </p>
        <div className="fixed inset-x-4 bottom-4 z-40">
          <button
            ref={mobileOpenButtonRef}
            type="button"
            onClick={() => setMobilePreviewOpen(true)}
            className="w-full rounded-xl border border-indigo-500/50 bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg"
          >
            Open Live Preview & Exports ({readiness.score}% Ready)
          </button>
        </div>
        {mobilePreviewOpen && (
          <div
            ref={mobileDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-preview-title"
            className="fixed inset-0 z-50 overflow-auto bg-slate-950/95 p-4"
          >
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 id="mobile-preview-title" className="text-base font-semibold text-slate-100">
                  {t.preview.title}
                </h2>
                <button
                  ref={mobileCloseButtonRef}
                  type="button"
                  onClick={() => setMobilePreviewOpen(false)}
                  className="rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
                >
                  Close
                </button>
              </div>
              {previewContent}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
