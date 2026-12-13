"use client";
import { useSubScreen } from "@/lib/useSubScreen";
import { useEffect, useMemo, useState } from "react";
import { BASICS, LEVELS, type BasicQ, type Level } from "@/content/basics";
import { rng, shuffle } from "@/lib/quiz";
import { cx } from "@/lib/utils";

const KEY = "nour:bases";
const ROUND = 10;
type Best = Partial<Record<Level, { best: number; plays: number }>>;

function loadBest(): Best {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

interface Item { q: BasicQ; options: string[]; correct: number }

function makeRound(level: Level, seed: string): Item[] {
  const r = rng(seed);
  return shuffle(BASICS.filter((b) => b.level === level), r)
    .slice(0, ROUND)
    .map((q) => {
      const options = shuffle([q.correct, ...q.wrong], r);
      return { q, options, correct: options.indexOf(q.correct) };
    });
}

export default function BasesQuiz() {
  const [best, setBest] = useState<Best>({});
  const [level, setLevel] = useState<Level | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useSubScreen(level !== null, () => setLevel(null));
  useEffect(() => { setBest(loadBest()); }, []);
  const counts = useMemo(() => Object.fromEntries(LEVELS.map((l) => [l.level, BASICS.filter((b) => b.level === l.level).length])), []);

  function start(l: Level) {
    setLevel(l); setItems(makeRound(l, `${l}-${Date.now()}`)); setI(0); setPicked(null); setScore(0); setDone(false);
  }
  function answer(k: number) {
    if (picked !== null) return;
    setPicked(k);
    if (k === items[i].correct) setScore((s) => s + 1);
  }
  function next() {
    if (i + 1 < items.length) { setI(i + 1); setPicked(null); return; }
    const final = score;
    const b = loadBest();
    const cur = b[level!] ?? { best: 0, plays: 0 };
    b[level!] = { best: Math.max(cur.best, final), plays: cur.plays + 1 };
    try { localStorage.setItem(KEY, JSON.stringify(b)); } catch {}
    setBest(b); setDone(true);
  }

  if (level === null) {
    return (
      <div className="space-y-3">
        {LEVELS.map((l) => {
          const b = best[l.level];
          return (
            <button key={l.level} onClick={() => start(l.level)} className="card w-full p-4 text-left transition hover:-translate-y-0.5 hover:border-primary/40">
              <div className="flex items-center justify-between">
                <div className="font-display text-xl font-semibold">Niveau {l.level} · {l.name}</div>
                <span className="text-xs text-muted">{counts[l.level]} questions</span>
              </div>
              <p className="mt-1 text-sm text-muted">{l.desc}</p>
              <p className="mt-2 text-xs text-primary">{b ? `Meilleur score : ${b.best}/${ROUND} · ${b.plays} partie${b.plays > 1 ? "s" : ""}` : `${ROUND} questions tirées au hasard`}</p>
            </button>
          );
        })}
        <p className="text-xs text-muted">
          Chaque question est confirmée dans le Coran (quran.com) ou dans un hadith de l'Encyclopédie du Hadith (hadeethenc.com) ; la source est indiquée après la réponse.
          La formulation reste à relire par une personne de science.
        </p>
      </div>
    );
  }

  if (done) {
    const msg = score >= 9 ? "Excellent, mā shāʾ Allāh !" : score >= 6 ? "Très bien, continue !" : "Bon début : chaque partie te fait progresser.";
    return (
      <div className="card space-y-4 p-6 text-center">
        <div className="text-sm text-muted">Niveau {level} · {LEVELS[level - 1].name}</div>
        <div className="font-display text-5xl font-semibold">{score}/{items.length}</div>
        <p>{msg}</p>
        <div className="flex flex-col gap-2">
          <button className="btn btn-primary" onClick={() => start(level)}>Rejouer ce niveau</button>
          {level < 3 && <button className="btn btn-ghost" onClick={() => start((level + 1) as Level)}>Passer au niveau {level + 1}</button>}
          <button className="btn btn-ghost" onClick={() => setLevel(null)}>Changer de niveau</button>
        </div>
      </div>
    );
  }

  const it = items[i];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <button onClick={() => setLevel(null)} className="hover:text-ink">← Niveaux</button>
        <span>{it.q.cat} · {i + 1}/{items.length}</span>
      </div>
      <div className="card p-5">
        <h2 className="font-display text-xl font-semibold leading-snug">{it.q.q}</h2>
        <div className="mt-4 space-y-2">
          {it.options.map((o, k) => {
            const ok = picked !== null && k === it.correct;
            const bad = picked === k && k !== it.correct;
            return (
              <button
                key={k}
                onClick={() => answer(k)}
                disabled={picked !== null}
                className={cx(
                  "w-full rounded-xl border px-4 py-3 text-left transition",
                  picked === null && "border-line hover:border-primary/50",
                  ok && "border-primary bg-primary/10",
                  bad && "border-red-400 bg-red-500/10",
                  picked !== null && !ok && !bad && "opacity-60",
                )}
              >
                {o}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-4 rounded-xl bg-gold/10 p-3 text-sm">
            <strong>{picked === it.correct ? "Bonne réponse. " : "Pas tout à fait. "}</strong>
            {it.q.why}
            {it.q.src && <div className="mt-1 text-xs text-muted">Référence : {it.q.src}</div>}
          </div>
        )}
      </div>
      {picked !== null && <button className="btn btn-primary w-full" onClick={next}>{i + 1 < items.length ? "Question suivante" : "Voir mon score"}</button>}
    </div>
  );
}
