import type { Metadata } from "next";
import { Amiri, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Newsreader } from "next/font/google";
import "../globals.css";
import { SiteHeader } from "@/components/site-header";
import { defaultLocale, dir, isLocale, locales, ui } from "@/lib/i18n";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});
const plexAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-ar",
  display: "swap",
});
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : defaultLocale;
  const t = ui[loc];
  return {
    title: `${t.brand} · ${t.tagline}`,
    description: t.heroLead,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : defaultLocale;
  const t = ui[loc];

  return (
    <html
      lang={loc}
      dir={dir(loc)}
      data-theme="light"
      suppressHydrationWarning
      className={`${newsreader.variable} ${plex.variable} ${plexAr.variable} ${amiri.variable}`}
    >
      <body className="min-h-[100dvh] antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteHeader locale={loc} />
        <main>{children}</main>
        <footer className="mt-24 border-t border-line">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-10 text-sm text-muted">
            <span className="display text-base text-ink">{t.brand}</span>
            <p className="max-w-prose leading-relaxed">{t.disclaimer}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
