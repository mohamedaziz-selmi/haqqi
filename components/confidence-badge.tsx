import { ui } from "@/lib/i18n";
import type { Confidence, Locale } from "@/lib/types";
import { Seal } from "./icons";

export function ConfidenceBadge({
  confidence,
  locale,
}: {
  confidence: Confidence;
  locale: Locale;
}) {
  const t = ui[locale];
  const label =
    confidence === "high"
      ? t.confidenceHigh
      : confidence === "medium"
        ? t.confidenceMedium
        : t.confidenceLow;

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <Seal size={14} className="text-accent" />
      <span>
        {t.confidence}
        {locale === "ar" ? "؟ " : ": "}
        {label}
      </span>
    </span>
  );
}
