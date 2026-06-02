import { JourneySpine } from "@/components/journey-spine";
import { MorphLink } from "@/components/morph-link";
import { Reveal } from "@/components/reveal";
import { ArrowRight } from "@/components/icons";
import { defaultLocale, isLocale, ui } from "@/lib/i18n";

const hero = {
  fr: {
    headline: "Vos droits ne disparaissent pas au poste de police.",
    sub: "Ce que la loi tunisienne garantit pendant une garde à vue, expliqué clairement, avec le texte exact.",
  },
  ar: {
    headline: "حقوقك لا تختفي في مركز الشرطة.",
    sub: "ما يضمنه القانون التونسي أثناء الاحتفاظ، بوضوحٍ ومع النصّ الرسمي.",
  },
} as const;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : defaultLocale;
  const t = ui[loc];
  const h = hero[loc];

  return (
    <div className="mx-auto max-w-5xl px-5">
      {/* Manifesto hero: the message is the visual. */}
      <section className="flex min-h-[72svh] flex-col justify-center py-16">
        <Reveal>
          <p className="mb-6 text-sm font-medium text-accent">{t.journeyKicker}</p>
          <h1 className="display max-w-[16ch] text-5xl text-ink sm:text-6xl lg:text-7xl">
            {h.headline}
          </h1>
          <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-muted">
            {h.sub}
          </p>
          <div className="mt-10">
            <MorphLink
              href={`/${loc}/rights/garde-a-vue`}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-surface transition-colors hover:bg-accent-strong"
            >
              {t.start}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </MorphLink>
          </div>
        </Reveal>
      </section>

      {/* Intent statement */}
      <Reveal className="border-t border-line py-16">
        <p className="display max-w-[28ch] text-2xl leading-snug text-ink sm:text-3xl">
          {t.heroLead}
        </p>
      </Reveal>

      {/* The journey index = the substance, not card soup. */}
      <section className="border-t border-line py-16">
        <Reveal>
          <h2 className="display text-2xl text-ink sm:text-3xl">{t.journeyTitle}</h2>
          <p className="mt-3 max-w-[52ch] text-muted">{t.journeyLead}</p>
        </Reveal>
        <Reveal index={1} className="mt-10 max-w-2xl">
          <JourneySpine locale={loc} />
        </Reveal>
      </section>
    </div>
  );
}
