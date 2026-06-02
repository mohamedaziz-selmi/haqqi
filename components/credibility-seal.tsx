import { ui } from "@/lib/i18n";
import type { Confidence, Locale, SourceSpine } from "@/lib/types";
import { ConfidenceBadge } from "./confidence-badge";
import { Seal } from "./icons";

/** The lone "trust seal": the credibility of this product is the citation +
    JORT date + last-verified on every claim, not a row of trust badges. */
export function CredibilitySeal({
  locale,
  source,
  confidence,
}: {
  locale: Locale;
  source: SourceSpine;
  confidence: Confidence;
}) {
  const t = ui[locale];
  const law = locale === "ar" ? source.lawAr : source.lawFr;
  const jort = locale === "ar" ? source.jortAr : source.jortFr;
  const inForce = locale === "ar" ? source.inForceAr : source.inForceFr;
  const url = locale === "ar" ? source.urlAr : source.urlFr;

  return (
    <aside className="rounded-lg border border-accent/30 bg-raised p-5">
      <div className="flex items-center gap-2 text-accent">
        <Seal size={18} />
        <span className="text-sm font-medium text-ink">{t.source}</span>
      </div>
      <dl className="mt-3 space-y-1.5 text-sm text-muted">
        <dd className="text-ink/90">{law}</dd>
        <dd>
          {jort} · {inForce}
        </dd>
        <dd>
          {t.verified} {source.lastVerified}
        </dd>
      </dl>
      <div className="mt-3 border-t border-line pt-3">
        <ConfidenceBadge confidence={confidence} locale={locale} />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
      >
        legislation-securite.tn ↗
      </a>
    </aside>
  );
}
