type AdSlotProps = {
  variant: "banner" | "sidebar";
  className?: string;
};

const ADSENSE_ENABLED = false;

export default function AdSlot({ variant, className = "" }: AdSlotProps) {
  // AdSense is intentionally disabled until traffic justifies enabling ads.
  if (!ADSENSE_ENABLED) {
    return null;
  }

  const base =
    "w-full rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 flex items-center justify-center";
  const size = variant === "banner" ? "min-h-[90px]" : "min-h-[280px] sticky top-24";

  return (
    <aside
      className={`${base} ${size} ${className}`}
      aria-label={variant === "banner" ? "Ad banner slot" : "Ad sidebar slot"}
    >
      <div className="px-4 py-4 text-center text-xs tracking-wide">
        AdSense {variant === "banner" ? "Banner" : "Sidebar"} Slot (Reserved Space)
      </div>
    </aside>
  );
}
