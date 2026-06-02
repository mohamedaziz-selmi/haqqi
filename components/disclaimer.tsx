import { ui } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function Disclaimer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <p className="max-w-prose text-xs leading-relaxed text-muted">
      {t.disclaimer}
    </p>
  );
}
