import { stages } from "@/lib/content/garde-a-vue";
import type { Locale } from "@/lib/types";
import { MorphLink } from "./morph-link";

/** The "case-file spine": the nine moments as a tailored index, labelled by
    content (never "Stage N"). The active marker is a shared element that slides
    between pages via the View Transitions API. */
export function JourneySpine({
  locale,
  activeId,
}: {
  locale: Locale;
  activeId?: string;
}) {
  return (
    <ol className="relative">
      {stages.map((s) => {
        const active = s.id === activeId;
        const q = locale === "ar" ? s.question.ar : s.question.fr;
        const href = `/${locale}/rights/garde-a-vue/${s.id}`;
        return (
          <li key={s.id} className="relative">
            <MorphLink
              href={href}
              ariaCurrent={active ? "page" : undefined}
              className={`group relative flex items-baseline gap-4 border-s py-3 ps-6 transition-colors ${
                active ? "border-accent" : "border-line hover:border-muted"
              }`}
            >
              {active && (
                <span
                  style={{ viewTransitionName: "spine-marker" }}
                  className="absolute top-[1.15rem] -start-[5px] size-2.5 rounded-full bg-accent ring-4 ring-surface"
                />
              )}
              <span className="font-mono text-xs tabular-nums text-muted">
                {String(s.index).padStart(2, "0")}
              </span>
              <span
                className={`text-[0.95rem] leading-snug transition-colors ${
                  active ? "text-ink" : "text-muted group-hover:text-ink"
                }`}
              >
                {q}
              </span>
            </MorphLink>
          </li>
        );
      })}
    </ol>
  );
}
