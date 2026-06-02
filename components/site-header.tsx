import { ui } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { LanguageToggle } from "./language-toggle";
import { MorphLink } from "./morph-link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <MorphLink href={`/${locale}`} className="flex items-baseline gap-2.5">
          <span className="display text-xl text-ink">{t.brand}</span>
          <span className="hidden text-xs text-muted sm:inline">{t.tagline}</span>
        </MorphLink>
        <nav className="flex items-center gap-1">
          <MorphLink
            href={`/${locale}/rights/garde-a-vue`}
            className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:bg-raised hover:text-ink"
          >
            {t.navJourney}
          </MorphLink>
          <LanguageToggle locale={locale} label={t.langSwitch} />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
