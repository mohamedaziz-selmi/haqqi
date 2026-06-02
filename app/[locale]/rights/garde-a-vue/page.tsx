import { CredibilitySeal } from "@/components/credibility-seal";
import { Disclaimer } from "@/components/disclaimer";
import { JourneySpine } from "@/components/journey-spine";
import { Reveal } from "@/components/reveal";
import { source } from "@/lib/content/garde-a-vue";
import { defaultLocale, isLocale, ui } from "@/lib/i18n";

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : defaultLocale;
  const t = ui[loc];

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <Reveal>
        <p className="text-sm font-medium text-accent">{t.journeyKicker}</p>
        <h1 className="display mt-3 max-w-[20ch] text-4xl text-ink sm:text-5xl">
          {t.journeyTitle}
        </h1>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted">
          {t.journeyLead}
        </p>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_18rem]">
        <Reveal className="max-w-2xl">
          <JourneySpine locale={loc} />
        </Reveal>
        <Reveal index={1} className="space-y-6 lg:pt-1">
          <CredibilitySeal locale={loc} source={source} confidence="high" />
          <Disclaimer locale={loc} />
        </Reveal>
      </div>
    </div>
  );
}
