"use client";
import { useNour } from "@/lib/store";
import { phoneticText } from "@/lib/phonetic";
import type { Hadith } from "@/lib/types";
import { cx } from "@/lib/utils";

export function useExerciseMode(): "fr" | "phonetic" {
  const { data } = useNour();
  return data.settings.exerciseMode === "phonetic" ? "phonetic" : "fr";
}

/** Choix du type d'exercices : sur la traduction française, ou en phonétique (le son de l'arabe en lettres latines). */
export function ExerciseModeSwitch({ hadith, className }: { hadith?: Hadith; className?: string }) {
  const { updateSettings } = useNour();
  const mode = useExerciseMode();
  const auto = hadith && mode === "phonetic" ? phoneticText(hadith).auto : false;
  const opts: Array<{ id: "fr" | "phonetic"; label: string; hint: string }> = [
    { id: "fr", label: "En français", hint: "sur la traduction" },
    { id: "phonetic", label: "En phonétique", hint: "sur le son de l'arabe" },
  ];
  return (
    <div className={className}>
      <p className="mb-2 text-sm font-medium">Type d'exercices</p>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Type d'exercices">
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={mode === o.id}
            onClick={() => updateSettings({ exerciseMode: o.id })}
            className={cx("rounded-xl border px-3 py-2.5 text-left transition", mode === o.id ? "border-primary bg-primary/10" : "border-line hover:border-primary/40")}
          >
            <span className="block text-sm font-medium">{o.label}</span>
            <span className="block text-xs text-muted">{o.hint}</span>
          </button>
        ))}
      </div>
      {mode === "phonetic" && (
        <p className="mt-2 text-xs text-muted">
          Écris les mots en lettres latines (les accents et les voyelles finales ne comptent pas) ou en lettres arabes.
          {auto && " La translittération de ce hadith est générée automatiquement à partir du texte arabe vocalisé : elle peut contenir des imperfections (voyelles longues, liaisons entre mots). À utiliser comme aide à la prononciation, pas comme référence."}
        </p>
      )}
    </div>
  );
}
