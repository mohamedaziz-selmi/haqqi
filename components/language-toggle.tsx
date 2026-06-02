"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/types";
import { withViewTransition } from "@/lib/view-transition";

/** The AR <-> FR flip. Switching language flips the whole layout direction,
    so it is one of the three motivated morph moments. */
export function LanguageToggle({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const target: Locale = locale === "ar" ? "fr" : "ar";
  const next = pathname.replace(/^\/(fr|ar)(?=\/|$)/, `/${target}`);

  return (
    <button
      type="button"
      lang={target}
      onClick={() => withViewTransition(() => router.push(next))}
      className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:bg-raised hover:text-ink"
    >
      {label}
    </button>
  );
}
