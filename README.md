<div align="center">

# حقّي · Haqqi

### Know your rights — before you need them.
**Connaître ses droits, avant d'en avoir besoin · اعرف حقوقك قبل أن تحتاجها**

A bilingual, citation-locked guide to what Tunisian law *actually* guarantees you
in police custody — every sentence backed by the exact article, in Arabic and French.

![Next.js 15](https://img.shields.io/badge/Next.js-15-111?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind v4](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-view--transitions-0a0a0a)
![Bilingual](https://img.shields.io/badge/AR%20%C2%B7%20FR-RTL%20%2B%20LTR-5b6ee1)
![License: MIT](https://img.shields.io/badge/License-MIT-3a7)

</div>

---

> In Tunisia, a lot of people — and sometimes the officers in the room — don't
> know what the law guarantees during a *garde à vue*. Haqqi says it plainly,
> in Arabic and French, with the exact article behind every single sentence.

## Why it exists

There is a gap between the law on paper and what happens in a police station.
After the 2016 reform, detainees gained the right to a lawyer during custody — yet
in the first year, **only about 22% actually saw one**, and most were never told
the right existed *(Human Rights Watch, 2018)*.

Haqqi closes that gap with the least glamorous tool there is: a calm, exact,
**citable** reference. Not a chatbot that improvises legal advice. Not a courtroom
drama. A librarian, not an oracle.

## What it does

It walks the **garde à vue (police custody) journey** — nine moments, from the
instant you're stopped to the moment you're released or brought before the
prosecutor:

```
الاحتفاظ · garde à vue
│
01 ─ How long can they hold you?
02 ─ What they must tell you
03 ─ Telling your family
04 ─ Do you have to talk?
05 ─● Getting a lawyer                         ← you are here
06 ─ What your lawyer can actually do
07 ─ If it's called terrorism
08 ─ If you're not detained, or you're the victim
09 ─ When the time runs out
```

Every moment is one **rights entry**, built from three honest registers:

```
┌─ a rights entry ───────────────────────────────────────────┐
│  Getting a lawyer                                           │
│                                                            │
│  Yes. From the moment you're held, you — or a relative —    │  ① THE ANSWER
│  can ask for a lawyer to be present during questioning…     │    plain, calm, focal
│                                                            │
│  ▸ What the law says        Art. 13 ter · الفصل 13 ثالثا     │  ② THE LAW
│    « …أن يطلب… إنابة محام… »   verbatim, AR + FR, on reveal   │    quoted, never paraphrased
│                                                            │
│  ⚠ What actually happens    ~22% saw a lawyer (HRW 16–17)   │  ③ THE REALITY
│                                                            │    sourced, never faked
│                                                            │
│  ◆ Source · JORT n°15, 19 Feb 2016 · verified 2026-06-01    │  the credibility seal
└────────────────────────────────────────────────────────────┘
```

## The only feature that matters: trust

- **Citation-locked.** Every legal claim resolves to a specific article, **quoted
  verbatim per language** from the official source (`legislation-securite.tn`).
  The Arabic is never a back-translation of the French; each comes from its own
  official edition.
- **Currency over cleverness.** Law changes. Every claim carries its **JORT date**
  and a **"last verified"** date, so nothing silently goes stale.
- **Honest about gaps.** Where a statistic doesn't exist, the app says so. Where an
  article isn't yet pinned to a verified number, it's flagged in the UI — not faked.

> ### A small war story, baked into the design
> While researching, the obvious sources nearly led to publishing a brand-new
> **December 2025 criminal-procedure code as Tunisian law**. It wasn't. It was
> *Morocco's*. Tunisia's code is still the **1968 text, as amended**. A general
> assistant answering from memory would have handed a frightened Tunisian the
> wrong country's law. So the rule is non-negotiable here: **verify jurisdiction
> and currency against a cited article before anything ships.**

## Design language — "Counsel"

Confidence and precision, not drama. Reading the room mattered: the user may be
scared, possibly detained — so the interface never raises its voice.

- **Type** — Newsreader / **Amiri** for authority; **IBM Plex Sans / Plex Arabic**
  for everything functional, giving Arabic and French genuine parity.
- **Color** — OKLCH, ink-on-paper light by default with a graphite dark mode, one
  steel-blue accent, and **no red anywhere** (it alarms a person already on edge).
- **Motion budget** — three *motivated* morph moments only: the journey spine, the
  law↔reality reveal, and the **AR↔FR flip** (the whole layout direction inverts).
  All of it honors `prefers-reduced-motion`.
- **Fully RTL-aware** — direction, type, and layout flip with the language.

## Tech

`Next.js 15` (App Router, fully static) · `TypeScript` (strict) · `Tailwind v4`
(`@theme` tokens) · `Motion` + the **View Transitions API** · `next/font`.
No backend — the legal corpus is typed, reviewable data in version control.

## Run

```bash
npm install
npm run dev      # http://localhost:3000  →  /fr  (or /ar)
npm run build    # 25 static pages, fr + ar
```

## Structure

```
haqqi/
├─ app/[locale]/                 # root layout sets <html lang/dir>; fr + ar
│  ├─ page.tsx                   # manifesto home
│  └─ rights/garde-a-vue/
│     ├─ page.tsx                # the journey (case-file spine)
│     └─ [stage]/page.tsx        # a rights entry (the three registers)
├─ components/                   # JourneySpine · LawExhibit · CredibilitySeal …
├─ lib/
│  ├─ content/garde-a-vue.ts     # the corpus: 9 stages, AR + FR, verbatim law
│  ├─ i18n.ts · types.ts
│  └─ view-transition.ts         # the morph helper
└─ middleware.ts                 # locale routing
```

## Roadmap

- [ ] **Détention préventive** (pre-trial detention) — the next vertical
- [ ] Everyday offenses: bounced cheques, *Loi 52* (drugs), online harassment
- [ ] A printable / shareable "your rights" card
- [ ] Offline-first (PWA) for use in low-signal places that need it most

## Disclaimer

Haqqi explains the law; it is **not legal advice** for your specific situation.
Sources and dates are shown on every claim. If your case is serious or specific,
talk to a licensed lawyer.

## License

MIT © 2026 Mohamed Aziz Selmi
