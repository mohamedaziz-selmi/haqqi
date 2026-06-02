export type Locale = "fr" | "ar";
export type Confidence = "high" | "medium" | "low";

export interface Bilingual {
  fr: string;
  ar: string;
}

export interface BilingualList {
  fr: string[];
  ar: string[];
}

/** A verbatim article quote, pulled per-language from the official source. Never back-translated. */
export interface LawQuote {
  articleFr: string;
  articleAr: string;
  textFr: string;
  textAr: string;
}

/** "What actually happens" — always sourced, or explicitly flagged as a data gap. Never the law. */
export interface InPractice {
  note: Bilingual;
  source?: string;
  dataGap?: boolean;
}

export interface Stage {
  id: string;
  index: number;
  question: Bilingual;
  answer: Bilingual;
  keyPoints: BilingualList;
  law: LawQuote[];
  /** Honest flag when an article reference is not yet pinned to a verified number. */
  lawNote?: Bilingual;
  inPractice?: InPractice;
  confidence: Confidence;
  related: string[];
}

/** Shared citation spine — every stage in this vertical traces back to it. */
export interface SourceSpine {
  lawFr: string;
  lawAr: string;
  jortFr: string;
  jortAr: string;
  inForceFr: string;
  inForceAr: string;
  urlFr: string;
  urlAr: string;
  lastVerified: string;
}
