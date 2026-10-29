"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FlaskConical, ShieldCheck } from "lucide-react";
import { jsPDF } from "jspdf";
import {
  BFSG_BARRIER_KEYS,
  BFSG_SAMPLE_DATA,
  BFSG_TRANSLATIONS,
  type BfsgBarrierKey,
  type ConformanceStatus,
  type EvaluationMethod,
} from "@/data/bfsgTranslations";
import { type Language } from "@/data/translations";

type BfsgGeneratorProps = {
  lang: Language;
};

const BFSG_STORAGE_KEY = "bfsg-form-v1";

type BfsgFormState = {
  under10Employees: boolean;
  under2MRevenue: boolean;
  b2cServices: boolean;
  companyName: string;
  websiteUrl: string;
  legalEntity: string;
  postalAddress: string;
  email: string;
  phone: string;
  conformanceStatus: ConformanceStatus;
  evaluationMethod: EvaluationMethod;
  selectedBarriers: BfsgBarrierKey[];
};

const DEFAULT_FORM_STATE: BfsgFormState = {
  under10Employees: true,
  under2MRevenue: true,
  b2cServices: true,
  companyName: "",
  websiteUrl: "",
  legalEntity: "",
  postalAddress: "",
  email: "",
  phone: "",
  conformanceStatus: "partially",
  evaluationMethod: "self",
  selectedBarriers: ["pdf_documents"],
};

export default function BfsgGenerator({ lang }: BfsgGeneratorProps) {
  const t = BFSG_TRANSLATIONS[lang];
  const mobileOpenButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const mobileCloseButtonRef = useRef<HTMLButtonElement>(null);
  const [formData, setFormData] = useState<BfsgFormState>(DEFAULT_FORM_STATE);
  const [storageHydrated, setStorageHydrated] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<"success" | "error">("success");
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  const isMicroExempt = formData.under10Employees && formData.under2MRevenue && formData.b2cServices;

  const barrierText = useMemo(
    () => formData.selectedBarriers.map((key) => t.barriers[key]),
    [formData.selectedBarriers, t.barriers],
  );
  const completion = useMemo(() => {
    const required = [
      formData.companyName,
      formData.websiteUrl,
      formData.legalEntity,
      formData.postalAddress,
      formData.email,
      formData.phone,
    ];
    const filled = required.filter((value) => value.trim().length > 0).length;
    return Math.round((filled / required.length) * 100);
  }, [formData]);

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

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BFSG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setFormData({ ...DEFAULT_FORM_STATE, ...parsed });
        }
      }
    } catch {
      // ignore storage parsing issues
    } finally {
      setStorageHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!storageHydrated) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(BFSG_STORAGE_KEY, JSON.stringify(formData));
      } catch {
        // ignore storage write issues
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [formData, storageHydrated]);

  const htmlOutput = useMemo(() => {
    const status = t.statuses[formData.conformanceStatus];
    const method = t.methods[formData.evaluationMethod];
    const barrierItems = barrierText.map((item) => `<li>${item}</li>`).join("");

    return `<article aria-label="Accessibility Statement">
  <h1>Accessibility Statement</h1>
  <section aria-label="Scope and operator details">
    <h2>Provider information</h2>
    <p><strong>Company:</strong> ${escapeHtml(formData.companyName || "-")} (${escapeHtml(formData.legalEntity || "-")})</p>
    <p><strong>Website:</strong> <a href="${escapeHtml(formData.websiteUrl || "#")}">${escapeHtml(formData.websiteUrl || "-")}</a></p>
    <p><strong>Address:</strong> ${escapeHtml(formData.postalAddress || "-")}</p>
    <p><strong>Accessibility contact:</strong> ${escapeHtml(formData.email || "-")} | ${escapeHtml(formData.phone || "-")}</p>
  </section>
  <section aria-label="Conformance status">
    <h2>Conformance status</h2>
    <p>${escapeHtml(status)} according to EN 301 549 and WCAG 2.1/2.2 AA reference model.</p>
    <p><strong>Evaluation method:</strong> ${escapeHtml(method)}</p>
  </section>
  <section aria-label="Known barriers and exceptions">
    <h2>Known barriers and temporary exceptions</h2>
    <ul>${barrierItems || "<li>No declared barriers at this time.</li>"}</ul>
  </section>
  <section aria-label="Micro-enterprise check">
    <h2>Micro-enterprise quick check</h2>
    <p>${escapeHtml(isMicroExempt ? t.badges.exempt : t.badges.mandatory)}</p>
  </section>
  <section aria-label="Authority contact block">
    <h2>${escapeHtml(t.authorityTitle)}</h2>
    <p>${escapeHtml(t.authorityBody)}</p>
  </section>
</article>`;
  }, [barrierText, formData, isMicroExempt, t]);

  const markdownOutput = useMemo(() => {
    const status = t.statuses[formData.conformanceStatus];
    const method = t.methods[formData.evaluationMethod];
    const barriers = barrierText.length > 0 ? barrierText.map((line) => `- ${line}`).join("\n") : "- No declared barriers at this time.";
    return [
      "# Accessibility Statement",
      "",
      "## Provider Information",
      `**Company:** ${formData.companyName || "-"} (${formData.legalEntity || "-"})`,
      `**Website:** ${formData.websiteUrl || "-"}`,
      `**Address:** ${formData.postalAddress || "-"}`,
      `**Contact:** ${formData.email || "-"} | ${formData.phone || "-"}`,
      "",
      "## Conformance Status",
      `${status} (EN 301 549 / WCAG 2.1 & 2.2 AA reference)`,
      `Evaluation Method: ${method}`,
      "",
      "## Known Barriers and Exceptions",
      barriers,
      "",
      "## Micro-Enterprise Check",
      isMicroExempt ? t.badges.exempt : t.badges.mandatory,
      "",
      `## ${t.authorityTitle}`,
      t.authorityBody,
    ].join("\n");
  }, [barrierText, formData, isMicroExempt, t]);

  async function copyHtml() {
    try {
      await navigator.clipboard.writeText(htmlOutput);
      setTransientNotice(t.actions.copiedHtml, "success");
    } catch {
      setTransientNotice("Clipboard copy failed. Please copy manually.", "error");
    }
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(markdownOutput);
      setTransientNotice(t.actions.copiedText, "success");
    } catch {
      setTransientNotice("Clipboard copy failed. Please copy manually.", "error");
    }
  }

  function downloadPdf() {
    try {
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 16;
      const contentWidth = pageWidth - margin * 2;
      const lineHeight = 5.5;
      const maxY = pageHeight - margin - 12;

      // Header on page 1
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("BFSG / European Accessibility Act (EAA) Statement", margin, margin + 4);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(110);
      doc.text(
        `Generated: ${new Date().toISOString().split("T")[0]} | Reference Model: EN 301 549 / WCAG 2.1 & 2.2 AA`,
        margin,
        margin + 9,
      );
      doc.setDrawColor(200);
      doc.line(margin, margin + 11, pageWidth - margin, margin + 11);
      doc.setTextColor(20);
      doc.setFontSize(10);

      let cursorY = margin + 18;
      let pageNumber = 1;

      const rawLines = markdownOutput.split("\n");
      for (const rawLine of rawLines) {
        if (!rawLine.trim()) {
          cursorY += 3;
          continue;
        }

        const isH1 = rawLine.startsWith("# ");
        const isH2 = rawLine.startsWith("## ");
        const isList = rawLine.startsWith("- ");
        const cleanText = rawLine.replace(/^#+\s*/, "").replace(/^-\s*/, "• ");

        if (isH1) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(13);
        } else if (isH2) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          cursorY += 2;
        } else {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9.5);
        }

        const wrapped = doc.splitTextToSize(cleanText, isList ? contentWidth - 4 : contentWidth);
        for (const line of wrapped) {
          if (cursorY + lineHeight > maxY) {
            // Running footer
            doc.setFontSize(8);
            doc.setTextColor(130);
            doc.text(`Page ${pageNumber}`, pageWidth / 2, pageHeight - 8, { align: "center" });
            doc.setTextColor(20);

            doc.addPage();
            pageNumber++;
            cursorY = margin + 8;
          }

          const x = isList ? margin + 3 : margin;
          doc.text(line, x, cursorY);
          cursorY += lineHeight;
        }

        if (isH2) {
          cursorY += 1.5;
        }
      }

      // Final page footer
      doc.setFontSize(8);
      doc.setTextColor(130);
      doc.text(`Page ${pageNumber}`, pageWidth / 2, pageHeight - 8, { align: "center" });

      doc.save("accessibility-statement.pdf");
      setTransientNotice("Multi-page PDF downloaded.", "success");
    } catch {
      setTransientNotice("PDF export failed. Please try again.", "error");
    }
  }

  function setTransientNotice(message: string, tone: "success" | "error") {
    setNoticeTone(tone);
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2500);
  }

  function toggleBarrier(barrier: BfsgBarrierKey) {
    setFormData((prev) => {
      const exists = prev.selectedBarriers.includes(barrier);
      return {
        ...prev,
        selectedBarriers: exists ? prev.selectedBarriers.filter((item) => item !== barrier) : [...prev.selectedBarriers, barrier],
      };
    });
  }

  function clearSavedData() {
    try {
      window.localStorage.removeItem(BFSG_STORAGE_KEY);
    } catch {
      // ignore
    }
    setFormData(DEFAULT_FORM_STATE);
  }

  const previewPanel = (
    <>
      <h2 className="text-base font-semibold text-slate-100">Live Accessibility Statement Preview</h2>
      <article className="max-h-[560px] overflow-auto rounded-lg border border-slate-700 bg-white p-4 text-sm leading-6 text-black">
        <h1 className="mb-2 text-lg font-semibold">Accessibility Statement</h1>
        <h2 className="mt-3 text-sm font-semibold">Provider information</h2>
        <p>
          {formData.companyName || "-"} ({formData.legalEntity || "-"})<br />
          {formData.websiteUrl || "-"}<br />
          {formData.postalAddress || "-"}<br />
          {formData.email || "-"} | {formData.phone || "-"}
        </p>
        <h2 className="mt-3 text-sm font-semibold">Conformance status</h2>
        <p>{t.statuses[formData.conformanceStatus]} (EN 301 549 / WCAG 2.1 & 2.2 AA)</p>
        <p>{t.methods[formData.evaluationMethod]}</p>
        <h2 className="mt-3 text-sm font-semibold">Known barriers and exceptions</h2>
        <ul className="list-disc pl-5">
          {barrierText.length > 0 ? barrierText.map((item) => <li key={item}>{item}</li>) : <li>No declared barriers at this time.</li>}
        </ul>
        <h2 className="mt-3 text-sm font-semibold">Micro-enterprise check</h2>
        <p>{isMicroExempt ? t.badges.exempt : t.badges.mandatory}</p>
        <h2 className="mt-3 text-sm font-semibold">{t.authorityTitle}</h2>
        <p>{t.authorityBody}</p>
      </article>

      <div className="grid gap-2">
        <button onClick={copyHtml} type="button" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
          {t.actions.html}
        </button>
        <button onClick={copyText} type="button" className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:border-indigo-500/60">
          {t.actions.text}
        </button>
        <button onClick={downloadPdf} type="button" className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:border-indigo-500/60">
          {t.actions.pdf}
        </button>
        {notice ? (
          <p className={`text-xs ${noticeTone === "success" ? "text-emerald-300" : "text-rose-300"}`}>
            {notice}
          </p>
        ) : null}
        <p className="text-xs text-slate-400">
          Use HTML for website pages, Markdown for CMS editors, and PDF for compliance records.
        </p>
      </div>
    </>
  );

  return (
    <section className="space-y-5 pb-20 lg:pb-0">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {t.trustBadge}
        </span>
        <h1 className="text-2xl font-bold text-slate-100 md:text-3xl">{t.heroTitle}</h1>
        <p className="max-w-4xl text-sm text-slate-300 md:text-base">{t.heroSubtitle}</p>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
          <span>{t.statementCompletionLabel}</span>
          <span>{completion}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full bg-indigo-500 transition-all" style={{ width: `${completion}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <a href="#bfsg-step-1" title={t.steps.micro} aria-label={t.steps.micro} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            1 · Micro
          </a>
          <a href="#bfsg-step-2" title={t.steps.company} aria-label={t.steps.company} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            2 · Company
          </a>
          <a href="#bfsg-step-3" title={t.steps.conformance} aria-label={t.steps.conformance} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            3 · Status
          </a>
          <a href="#bfsg-step-4" title={t.steps.barriers} aria-label={t.steps.barriers} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            4 · Barriers
          </a>
          <a href="#bfsg-step-5" title={t.steps.authority} aria-label={t.steps.authority} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            5 · Authority
          </a>
        </div>
        <p className="mt-2 text-xs text-slate-400">{t.requiredHint}</p>
        <button
          type="button"
          onClick={clearSavedData}
          className="mt-2 text-xs text-slate-400 underline underline-offset-2 hover:text-slate-200"
        >
          Clear saved form data
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_460px]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <button
              type="button"
              onClick={() => setFormData(BFSG_SAMPLE_DATA)}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/20 px-3 py-2 text-sm font-semibold text-indigo-100 transition hover:border-indigo-400"
            >
              <FlaskConical className="h-4 w-4" />
              {t.sampleButton}
            </button>
          </div>

          <div id="bfsg-step-1" className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.steps.micro}</h2>
            <Toggle label={t.fields.under10Employees} checked={formData.under10Employees} onChange={() => setFormData((prev) => ({ ...prev, under10Employees: !prev.under10Employees }))} />
            <Toggle label={t.fields.under2MRevenue} checked={formData.under2MRevenue} onChange={() => setFormData((prev) => ({ ...prev, under2MRevenue: !prev.under2MRevenue }))} />
            <Toggle label={t.fields.b2cServices} checked={formData.b2cServices} onChange={() => setFormData((prev) => ({ ...prev, b2cServices: !prev.b2cServices }))} />
            <p
              className={`rounded-lg border px-3 py-2 text-sm ${
                isMicroExempt ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-200" : "border-amber-500/50 bg-amber-500/10 text-amber-200"
              }`}
            >
              {isMicroExempt ? t.badges.exempt : t.badges.mandatory}
            </p>
          </div>

          <div id="bfsg-step-2" className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.steps.company}</h2>
            <Input label={t.fields.companyName} value={formData.companyName} onChange={(value) => setFormData((prev) => ({ ...prev, companyName: value }))} required />
            <Input label={t.fields.websiteUrl} value={formData.websiteUrl} onChange={(value) => setFormData((prev) => ({ ...prev, websiteUrl: value }))} inputType="url" required />
            <Input label={t.fields.legalEntity} value={formData.legalEntity} onChange={(value) => setFormData((prev) => ({ ...prev, legalEntity: value }))} required />
            <Input label={t.fields.postalAddress} value={formData.postalAddress} onChange={(value) => setFormData((prev) => ({ ...prev, postalAddress: value }))} required />
            <Input label={t.fields.email} value={formData.email} onChange={(value) => setFormData((prev) => ({ ...prev, email: value }))} inputType="email" required />
            <Input label={t.fields.phone} value={formData.phone} onChange={(value) => setFormData((prev) => ({ ...prev, phone: value }))} inputType="tel" required />
          </div>

          <div id="bfsg-step-3" className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.steps.conformance}</h2>
            <FieldTitle>{t.fields.conformanceStatus}</FieldTitle>
            {(["fully", "partially", "non"] as ConformanceStatus[]).map((status) => (
              <Toggle
                key={status}
                label={t.statuses[status]}
                checked={formData.conformanceStatus === status}
                onChange={() => setFormData((prev) => ({ ...prev, conformanceStatus: status }))}
                radio
                name="conformanceStatus"
              />
            ))}

            <FieldTitle>{t.fields.evaluationMethod}</FieldTitle>
            {(["self", "external", "hybrid"] as EvaluationMethod[]).map((method) => (
              <Toggle
                key={method}
                label={t.methods[method]}
                checked={formData.evaluationMethod === method}
                onChange={() => setFormData((prev) => ({ ...prev, evaluationMethod: method }))}
                radio
                name="evaluationMethod"
              />
            ))}
          </div>

          <div id="bfsg-step-4" className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.steps.barriers}</h2>
            <FieldTitle>{t.fields.knownBarriers}</FieldTitle>
            {BFSG_BARRIER_KEYS.map((key) => (
              <Toggle key={key} label={t.barriers[key]} checked={formData.selectedBarriers.includes(key)} onChange={() => toggleBarrier(key)} />
            ))}
          </div>

          <div id="bfsg-step-5" className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.steps.authority}</h2>
            <p className="rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-300">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400">{t.authorityTitle}</span>
              {t.authorityBody}
            </p>
          </div>
        </div>

        <div className="hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 lg:block lg:sticky lg:top-24 lg:space-y-4">
          {previewPanel}
        </div>
      </div>
      <div className="lg:hidden">
        <div className="fixed inset-x-4 bottom-4 z-40">
          <button
            ref={mobileOpenButtonRef}
            type="button"
            onClick={() => setMobilePreviewOpen(true)}
            className="w-full rounded-xl border border-indigo-500/50 bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg"
          >
            Open Statement Preview & Exports
          </button>
        </div>
        {mobilePreviewOpen ? (
          <div
            ref={mobileDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bfsg-preview-title"
            className="fixed inset-0 z-50 overflow-auto bg-slate-950/95 p-4"
          >
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 id="bfsg-preview-title" className="text-base font-semibold text-slate-100">
                  Live Accessibility Statement Preview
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
              <div className="space-y-4">{previewPanel}</div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function FieldTitle({ children }: { children: string }) {
  return <p className="text-xs uppercase tracking-wide text-slate-400">{children}</p>;
}

function Input({
  label,
  value,
  onChange,
  inputType = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  inputType?: "text" | "url" | "email" | "tel";
  required?: boolean;
}) {
  return (
    <label className="block text-sm text-slate-200">
      <span className="mb-1 block text-xs uppercase tracking-wide text-slate-400">
        {label}
        {required ? <span className="ml-1 text-rose-400">*</span> : null}
      </span>
      <input
        type={inputType}
        value={value}
        aria-required={required}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-indigo-500 transition focus:ring-2"
      />
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
  radio = false,
  name,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  radio?: boolean;
  name?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 hover:border-indigo-500/60">
      <input
        type={radio ? "radio" : "checkbox"}
        name={radio ? name : undefined}
        checked={checked}
        onChange={onChange}
        className="mt-1 h-4 w-4 accent-indigo-500"
      />
      <span>{label}</span>
    </label>
  );
}
