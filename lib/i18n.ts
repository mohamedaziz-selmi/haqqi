import type { Locale } from "./types";

export const locales: Locale[] = ["fr", "ar"];
export const defaultLocale: Locale = "fr";

export const dir = (l: Locale): "rtl" | "ltr" => (l === "ar" ? "rtl" : "ltr");
export const other = (l: Locale): Locale => (l === "ar" ? "fr" : "ar");
export const isLocale = (v: string): v is Locale => locales.includes(v as Locale);

export const ui = {
  fr: {
    brand: "Haqqi",
    tagline: "Vos droits, pendant la procédure.",
    heroLead:
      "En Tunisie, beaucoup de gens — et parfois la police elle-même — ignorent ce que la loi garantit pendant une garde à vue. Voici ce qu'elle dit, exactement, avec sa source.",
    navJourney: "Le parcours",
    start: "Connaître mes droits",
    journeyKicker: "Garde à vue",
    journeyTitle: "La garde à vue, étape par étape",
    journeyLead:
      "Ce qui peut vous arriver entre l'interpellation et le moment où vous êtes libéré ou présenté au procureur. Chaque étape renvoie à l'article exact.",
    theLaw: "Ce que dit la loi",
    inPractice: "Ce qui se passe en pratique",
    noData: "Aucune statistique fiable trouvée à ce jour. À sourcer.",
    confidence: "Fiabilité",
    confidenceHigh: "Élevée — texte officiel vérifié",
    confidenceMedium: "Moyenne — source secondaire",
    confidenceLow: "Faible — déduit",
    verified: "Vérifié le",
    source: "Source",
    keyPoints: "L'essentiel",
    related: "À lire aussi",
    prev: "Étape précédente",
    next: "Étape suivante",
    backToJourney: "Revenir au parcours",
    disclaimer:
      "Ceci explique la loi ; ce n'est pas un conseil juridique pour votre situation.",
    langSwitch: "العربية",
    revealLaw: "Lire le texte de loi",
    hideLaw: "Masquer le texte",
    officialText: "Texte officiel",
    stage: "Étape",
  },
  ar: {
    brand: "حقّي",
    tagline: "حقوقك، أثناء الإجراءات.",
    heroLead:
      "في تونس، كثيرٌ من الناس — وأحيانًا الشرطة نفسها — يجهلون ما يضمنه القانون أثناء الاحتفاظ. هذا ما يقوله القانون بالضبط، مع مصدره.",
    navJourney: "المسار",
    start: "تعرّف على حقوقك",
    journeyKicker: "الاحتفاظ",
    journeyTitle: "الاحتفاظ، مرحلةً مرحلة",
    journeyLead:
      "ما قد يحدث لك من لحظة الإيقاف إلى أن يُطلَق سراحك أو تُقدَّم إلى وكيل الجمهورية. كلّ مرحلة تحيل على الفصل المعنيّ بالضبط.",
    theLaw: "ما يقوله القانون",
    inPractice: "ما يحدث في الواقع",
    noData: "لم نعثر على إحصائية موثوقة إلى الآن. في انتظار مصدر.",
    confidence: "درجة الموثوقية",
    confidenceHigh: "عالية — نصٌّ رسميٌّ مُتحقَّقٌ منه",
    confidenceMedium: "متوسطة — مصدر ثانوي",
    confidenceLow: "منخفضة — استنتاج",
    verified: "تاريخ التحقّق",
    source: "المصدر",
    keyPoints: "الخلاصة",
    related: "اقرأ أيضًا",
    prev: "المرحلة السابقة",
    next: "المرحلة التالية",
    backToJourney: "العودة إلى المسار",
    disclaimer: "هذا شرحٌ للقانون وليس استشارةً قانونيةً تخصّ وضعك.",
    langSwitch: "Français",
    revealLaw: "إظهار نصّ القانون",
    hideLaw: "إخفاء النصّ",
    officialText: "نصٌّ رسمي",
    stage: "مرحلة",
  },
} as const;

export type UI = (typeof ui)[Locale];
