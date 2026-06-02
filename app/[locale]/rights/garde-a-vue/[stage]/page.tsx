import { notFound } from "next/navigation";
import { CredibilitySeal } from "@/components/credibility-seal";
import { Disclaimer } from "@/components/disclaimer";
import { ArrowLeft, ArrowRight, Warning } from "@/components/icons";
import { JourneySpine } from "@/components/journey-spine";
import { LawExhibit } from "@/components/law-exhibit";
import { MorphLink } from "@/components/morph-link";
import { Reveal } from "@/components/reveal";
import { getStage, source, stageIds, stages } from "@/lib/content/garde-a-vue";
import { defaultLocale, isLocale, ui } from "@/lib/i18n";

export function generateStaticParams() {
  return stageIds.map((stage) => ({ stage }));
}

export default async function StagePage({
  params,
}: {
  params: Promise<{ locale: string; stage: string }>;
}) {
  const { locale, stage } = await params;
  const loc = isLocale(locale) ? locale : defaultLocale;
  const t = ui[loc];
  const data = getStage(stage);
  if (!data) notFound();

  const idx = stages.findIndex((s) => s.id === stage);
  const prev = idx > 0 ? stages[idx - 1] : null;
  const next = idx < stages.length - 1 ? stages[idx + 1] : null;
  const journeyHref = `/${loc}/rights/garde-a-vue`;

  const question = loc === "ar" ? data.question.ar : data.question.fr;
  const answer = loc === "ar" ? data.answer.ar : data.answer.fr;
  const points = loc === "ar" ? data.keyPoints.ar : data.keyPoints.fr;
  const related = data.related
    .map((id) => stages.find((s) => s.id === id))
    .filter((s): s is (typeof stages)[number] => Boolean(s));

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="grid gap-12 lg:grid-cols-[15rem_1fr]">
        {/* Where you are in the file */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <MorphLink
              href={journeyHref}
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft size={15} className="rtl:rotate-180" />
              {t.backToJourney}
            </MorphLink>
            <div className="mt-6">
              <JourneySpine locale={loc} activeId={data.id} />
            </div>
          </div>
        </aside>

        <article className="min-w-0 max-w-2xl">
          <MorphLink
            href={journeyHref}
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink lg:hidden"
          >
            <ArrowLeft size={15} className="rtl:rotate-180" />
            {t.backToJourney}
          </MorphLink>

          {/* Register 1 — the answer (focal) */}
          <Reveal>
            <p className="text-sm font-medium text-accent">{t.journeyKicker}</p>
            <h1 className="display mt-3 text-3xl leading-tight text-ink sm:text-4xl">
              {question}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-ink/90">{answer}</p>
          </Reveal>

          {/* Key points */}
          <Reveal index={1} className="mt-10">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted">
              {t.keyPoints}
            </h2>
            <ul className="mt-4 space-y-3">
              {points.map((p, i) => (
                <li
                  key={i}
                  className="border-s-2 border-accent/30 ps-4 text-ink/90"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Register 2 — the law, as an exhibit */}
          <Reveal index={2} className="mt-10">
            <LawExhibit
              quotes={data.law}
              locale={loc}
              note={data.lawNote ? (loc === "ar" ? data.lawNote.ar : data.lawNote.fr) : undefined}
              labels={{
                theLaw: t.theLaw,
                reveal: t.revealLaw,
                hide: t.hideLaw,
                official: t.officialText,
              }}
            />
          </Reveal>

          {/* Register 3 — what actually happens (clearly secondary) */}
          {data.inPractice && (
            <Reveal index={2} className="mt-8">
              <aside className="rounded-lg border border-caution/30 bg-caution/[0.07] p-5">
                <h2 className="flex items-center gap-2 text-sm font-medium text-ink">
                  <Warning size={16} className="text-caution" />
                  {t.inPractice}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {loc === "ar" ? data.inPractice.note.ar : data.inPractice.note.fr}
                </p>
                {data.inPractice.dataGap ? (
                  <p className="mt-2 text-xs italic text-muted">{t.noData}</p>
                ) : (
                  data.inPractice.source && (
                    <p className="mt-2 text-xs text-muted">
                      {t.source}
                      {loc === "ar" ? "؟ " : ": "}
                      {data.inPractice.source}
                    </p>
                  )
                )}
              </aside>
            </Reveal>
          )}

          {/* The seal */}
          <div className="mt-10">
            <CredibilitySeal locale={loc} source={source} confidence={data.confidence} />
          </div>

          {/* Related */}
          {related.length > 0 && (
            <nav className="mt-10">
              <h2 className="text-sm font-medium text-muted">{t.related}</h2>
              <ul className="mt-3 space-y-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <MorphLink
                      href={`/${loc}/rights/garde-a-vue/${r.id}`}
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {loc === "ar" ? r.question.ar : r.question.fr}
                    </MorphLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Prev / next (direction-aware) */}
          <nav className="mt-12 flex items-stretch justify-between gap-4 border-t border-line pt-6">
            {prev ? (
              <MorphLink
                href={`/${loc}/rights/garde-a-vue/${prev.id}`}
                className="group flex max-w-[45%] items-center gap-2 text-start text-sm text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft size={16} className="shrink-0 rtl:rotate-180" />
                <span>
                  <span className="block text-xs">{t.prev}</span>
                  <span className="block text-ink/80">
                    {loc === "ar" ? prev.question.ar : prev.question.fr}
                  </span>
                </span>
              </MorphLink>
            ) : (
              <span />
            )}
            {next && (
              <MorphLink
                href={`/${loc}/rights/garde-a-vue/${next.id}`}
                className="group flex max-w-[45%] items-center gap-2 text-end text-sm text-muted transition-colors hover:text-ink ms-auto"
              >
                <span>
                  <span className="block text-xs">{t.next}</span>
                  <span className="block text-ink/80">
                    {loc === "ar" ? next.question.ar : next.question.fr}
                  </span>
                </span>
                <ArrowRight size={16} className="shrink-0 rtl:rotate-180" />
              </MorphLink>
            )}
          </nav>

          <div className="mt-10">
            <Disclaimer locale={loc} />
          </div>
        </article>
      </div>
    </div>
  );
}
