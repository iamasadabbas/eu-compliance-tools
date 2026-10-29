"use client";

import { useEffect, useMemo, useState } from "react";
import { FlaskConical, ShieldCheck } from "lucide-react";
import LabelPreviewAndExport from "@/components/LabelPreviewAndExport";
import {
  DEFAULT_FORM_DATA,
  DESTINATION_COUNTRIES,
  SAMPLE_FORM_DATA,
  TRANSLATIONS,
  WARNING_KEYS,
  type DestinationCountry,
  type GpsrFormData,
  type LabelFormat,
  type Language,
  type WarningKey,
} from "@/data/translations";

const GPSR_STORAGE_KEY = "gpsr-form-v1";

type GpsrGeneratorProps = {
  lang: Language;
  initialFormData?: GpsrFormData;
};

function parseHashConfig(hash: string): Partial<GpsrFormData> | null {
  if (!hash || !hash.startsWith("#cfg=")) return null;
  try {
    const rawJson = decodeURIComponent(hash.slice(5));
    const parsed = JSON.parse(rawJson);
    if (parsed && typeof parsed === "object") {
      return parsed as Partial<GpsrFormData>;
    }
  } catch {
    // ignore malformed shared links
  }
  return null;
}

export default function GpsrGenerator({ lang, initialFormData }: GpsrGeneratorProps) {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState<GpsrFormData>(() => {
    let merged: GpsrFormData = initialFormData ?? DEFAULT_FORM_DATA;
    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(GPSR_STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          if (saved && typeof saved === "object") {
            merged = { ...merged, ...saved };
          }
        }
      } catch {
        // ignore localStorage parsing issues
      }
      const hashConfig = parseHashConfig(window.location.hash);
      if (hashConfig) {
        try {
          merged = { ...merged, ...hashConfig };
        } catch {
          // ignore malformed hash
        }
      }      
    }
    return merged;
  });

  useEffect(() => {
    function onHashChange() {
      const parsed = parseHashConfig(window.location.hash);
      if (parsed) {
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
    }

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(GPSR_STORAGE_KEY, JSON.stringify(formData));
      } catch {
        // storage may be unavailable; no-op
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [formData]);

  const formats = useMemo(
    () => ["4x6_thermal", "100x50_thermal", "50x30_compact", "amazon_image"] as LabelFormat[],
    [],
  );
  const completion = useMemo(() => {
    const required = [
      formData.manufacturerName,
      formData.manufacturerAddress,
      formData.manufacturerContact,
      formData.euRpName,
      formData.euRpAddress,
      formData.euRpContact,
      formData.productName,
      formData.model,
      formData.technicalUrl,
    ];
    const filled = required.filter((value) => value.trim().length > 0).length;
    return Math.round((filled / required.length) * 100);
  }, [formData]);

  function updateField<K extends keyof GpsrFormData>(key: K, value: GpsrFormData[K]) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function toggleDestination(country: DestinationCountry) {
    setFormData((prev) => {
      const exists = prev.destinations.includes(country);
      return {
        ...prev,
        destinations: exists
          ? prev.destinations.filter((code) => code !== country)
          : [...prev.destinations, country],
      };
    });
  }

  function toggleWarning(warningKey: WarningKey) {
    setFormData((prev) => {
      const exists = prev.selectedWarnings.includes(warningKey);
      return {
        ...prev,
        selectedWarnings: exists
          ? prev.selectedWarnings.filter((item) => item !== warningKey)
          : [...prev.selectedWarnings, warningKey],
      };
    });
  }

  function toggleSymbol(symbol: keyof GpsrFormData["symbols"]) {
    setFormData((prev) => ({ ...prev, symbols: { ...prev.symbols, [symbol]: !prev.symbols[symbol] } }));
  }

  const templateCtaByLang: Record<Language, string> = {
    en: "Looking for a product-specific preset? Browse industry templates ->",
    de: "Produktspezifische Vorlage gesucht? Branchenvorlagen ansehen ->",
    fr: "Besoin d'un preset par produit ? Voir les modeles sectoriels ->",
    es: "Buscas una plantilla por producto? Ver plantillas por sector ->",
  };

  function clearSavedData() {
    try {
      window.localStorage.removeItem(GPSR_STORAGE_KEY);
    } catch {
      // ignore
    }
    setFormData(initialFormData ?? DEFAULT_FORM_DATA);
  }

  return (
    <section className="space-y-5 pb-20 lg:pb-0">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {t.trustBadge}
        </span>
        <h1 className="text-2xl font-bold text-slate-100 md:text-3xl">{t.heroTitle}</h1>
        <p className="max-w-4xl text-sm text-slate-300 md:text-base">{t.heroSubtitle}</p>
        <a href="#industry-templates" className="inline-block text-xs text-indigo-300 underline underline-offset-2">
          {templateCtaByLang[lang]}
        </a>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
          <span>{t.progress.formCompletion}</span>
          <span>{completion}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full bg-indigo-500 transition-all" style={{ width: `${completion}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <a href="#gpsr-step-a" title={t.sections.manufacturer} aria-label={t.sections.manufacturer} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            A · Mfr
          </a>
          <a href="#gpsr-step-b" title={t.sections.euRp} aria-label={t.sections.euRp} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            B · EU RP
          </a>
          <a href="#gpsr-step-c" title={t.sections.product} aria-label={t.sections.product} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            C · Product
          </a>
          <a href="#gpsr-step-d" title={t.sections.destinations} aria-label={t.sections.destinations} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            D · Warnings
          </a>
          <a href="#gpsr-step-e" title={t.sections.symbolsAndSize} aria-label={t.sections.symbolsAndSize} className="rounded-md border border-slate-700 px-2 py-1 text-slate-300 hover:border-indigo-500/60 hover:text-white">
            E · Format
          </a>
        </div>
        <p className="mt-2 text-xs text-slate-400">{t.progress.requiredHint}</p>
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
              onClick={() => setFormData(SAMPLE_FORM_DATA)}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/20 px-3 py-2 text-sm font-semibold text-indigo-100 transition hover:border-indigo-400"
            >
              <FlaskConical className="h-4 w-4" />
              {t.sampleButton}
            </button>
          </div>

          <div id="gpsr-step-a" className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.sections.manufacturer}</h2>
            <Input
              label={t.fields.manufacturerName}
              value={formData.manufacturerName}
              onChange={(value) => updateField("manufacturerName", value)}
              required
            />
            <TextArea
              label={t.fields.manufacturerAddress}
              value={formData.manufacturerAddress}
              onChange={(value) => updateField("manufacturerAddress", value)}
              required
            />
            <Input
              label={t.fields.manufacturerContact}
              value={formData.manufacturerContact}
              onChange={(value) => updateField("manufacturerContact", value)}
              inputType="email"
              required
            />
          </div>

          <div id="gpsr-step-b" className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.sections.euRp}</h2>
            <Input label={t.fields.euRpName} value={formData.euRpName} onChange={(value) => updateField("euRpName", value)} required />
            <TextArea label={t.fields.euRpAddress} value={formData.euRpAddress} onChange={(value) => updateField("euRpAddress", value)} required />
            <Input label={t.fields.euRpContact} value={formData.euRpContact} onChange={(value) => updateField("euRpContact", value)} inputType="email" required />
          </div>

          <div id="gpsr-step-c" className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.sections.product}</h2>
            <Input label={t.fields.productName} value={formData.productName} onChange={(value) => updateField("productName", value)} required />
            <Input label={t.fields.model} value={formData.model} onChange={(value) => updateField("model", value)} required />
            <Input label={t.fields.technicalUrl} value={formData.technicalUrl} onChange={(value) => updateField("technicalUrl", value)} inputType="url" required />
          </div>

          <div id="gpsr-step-d" className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.sections.destinations}</h2>
            <p className="text-xs uppercase tracking-wide text-slate-400">{t.fields.destinations}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {DESTINATION_COUNTRIES.map((country) => (
                <ToggleBox
                  key={country}
                  label={t.countries[country]}
                  checked={formData.destinations.includes(country)}
                  onChange={() => toggleDestination(country)}
                />
              ))}
            </div>
            <p className="text-xs uppercase tracking-wide text-slate-400">{t.fields.warnings}</p>
            <div className="grid gap-2">
              {WARNING_KEYS.map((warningKey) => (
                <ToggleBox
                  key={warningKey}
                  label={t.warnings[warningKey]}
                  checked={formData.selectedWarnings.includes(warningKey)}
                  onChange={() => toggleWarning(warningKey)}
                />
              ))}
            </div>
          </div>

          <div id="gpsr-step-e" className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-base font-semibold text-slate-100">{t.sections.symbolsAndSize}</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              <ToggleBox label={t.symbols.ce} checked={formData.symbols.ce} onChange={() => toggleSymbol("ce")} />
              <ToggleBox label={t.symbols.weee} checked={formData.symbols.weee} onChange={() => toggleSymbol("weee")} />
              <ToggleBox label={t.symbols.age03} checked={formData.symbols.age03} onChange={() => toggleSymbol("age03")} />
              <ToggleBox label={t.symbols.fire} checked={formData.symbols.fire} onChange={() => toggleSymbol("fire")} />
              <ToggleBox label={t.symbols.fragile} checked={formData.symbols.fragile} onChange={() => toggleSymbol("fragile")} />
              <ToggleBox
                label={t.symbols.recyclable}
                checked={formData.symbols.recyclable}
                onChange={() => toggleSymbol("recyclable")}
              />
            </div>

            <label className="block text-sm text-slate-200">
              <span className="mb-1 block text-xs uppercase tracking-wide text-slate-400">{t.fields.labelFormat}</span>
              <select
                value={formData.labelFormat}
                onChange={(event) => updateField("labelFormat", event.target.value as LabelFormat)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-indigo-500 transition focus:ring-2"
              >
                {formats.map((format) => (
                  <option key={format} value={format}>
                    {t.formats[format]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <LabelPreviewAndExport lang={lang} formData={formData} />
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  inputType?: "text" | "url" | "email" | "tel";
  required?: boolean;
};

function Input({ label, value, onChange, inputType = "text", required = false }: FieldProps) {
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

function TextArea({ label, value, onChange, required = false }: FieldProps) {
  return (
    <label className="block text-sm text-slate-200">
      <span className="mb-1 block text-xs uppercase tracking-wide text-slate-400">
        {label}
        {required ? <span className="ml-1 text-rose-400">*</span> : null}
      </span>
      <textarea
        rows={3}
        value={value}
        aria-required={required}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-indigo-500 transition focus:ring-2"
      />
    </label>
  );
}

type ToggleBoxProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

function ToggleBox({ label, checked, onChange }: ToggleBoxProps) {
  return (
    <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 hover:border-indigo-500/60">
      <input type="checkbox" checked={checked} onChange={onChange} className="mt-1 h-4 w-4 accent-indigo-500" />
      <span>{label}</span>
    </label>
  );
}
