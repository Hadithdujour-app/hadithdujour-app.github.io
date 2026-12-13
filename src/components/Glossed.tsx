"use client";
import { useMemo, useState } from "react";
import { glossify } from "@/lib/glossary";

/** Affiche un texte français en soulignant les mots difficiles ; un appui affiche leur définition en une ligne. */
export function Glossed({ text, className }: { text: string; className?: string }) {
  const pieces = useMemo(() => glossify(text), [text]);
  const [open, setOpen] = useState<{ label: string; def: string } | null>(null);
  return (
    <>
      <p className={className}>
        {pieces.map((p, i) =>
          p.term ? (
            <button
              key={i}
              type="button"
              onClick={() => setOpen(open?.label === p.term!.label ? null : p.term!)}
              className="cursor-pointer underline decoration-gold decoration-dotted decoration-2 underline-offset-4"
              aria-label={`${p.text} : voir la définition`}
            >
              {p.text}
            </button>
          ) : (
            <span key={i}>{p.text}</span>
          ),
        )}
      </p>
      {open && (
        <p role="status" className="mt-2 rounded-lg bg-gold/15 px-3 py-2 text-left font-sans text-sm leading-snug text-ink">
          <strong>{open.label}</strong> : {open.def}
        </p>
      )}
    </>
  );
}
