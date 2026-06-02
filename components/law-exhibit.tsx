"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { LawQuote, Locale } from "@/lib/types";
import { FileText } from "./icons";

/** "The law" register, framed like an exhibit. The verbatim text is revealed on
    demand (the law<->reality two-layer morph), so the plain answer stays primary. */
export function LawExhibit({
  quotes,
  locale,
  labels,
  note,
}: {
  quotes: LawQuote[];
  locale: Locale;
  labels: { theLaw: string; reveal: string; hide: string; official: string };
  note?: string;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section className="overflow-hidden rounded-lg border border-line bg-law">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-4 text-start transition-colors hover:bg-ink/[0.03]"
      >
        <span className="flex items-center gap-2 text-sm font-medium text-ink">
          <FileText size={18} className="text-accent" />
          {labels.theLaw}
        </span>
        <span className="text-sm text-accent">{open ? labels.hide : labels.reveal}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="law"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="space-y-5 px-4 pb-5">
              {quotes.map((q, i) => {
                const article = locale === "ar" ? q.articleAr : q.articleFr;
                const text = locale === "ar" ? q.textAr : q.textFr;
                return (
                  <blockquote key={i} className="border-s-2 border-accent/40 ps-4">
                    <cite className="block text-xs font-medium not-italic text-accent">
                      {labels.official} · {article}
                    </cite>
                    <p className="law-text mt-2 text-[0.95rem] text-ink/90">{text}</p>
                  </blockquote>
                );
              })}
              {note && (
                <p className="rounded-md bg-caution/10 p-3 text-xs leading-relaxed text-muted">
                  {note}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
