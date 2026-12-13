"use client";
import { useSubScreen } from "@/lib/useSubScreen";
import { useEffect, useMemo, useState } from "react";
import { CORAN_QS, THEMES, VERSES, type CoranQ } from "@/content/coran";
import { rng, shuffle } from "@/lib/quiz";
import { Glossed } from "@/components/Glossed";
import { cx } from "@/lib/utils";

const KEY = "nour:coran";
const ROUND = 8;
type Best = Record<string, { best: number; plays: number }>;
function loadBest(): Best {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
interface Item { q: CoranQ; options: string[]; correct: number }

function makeRound(theme: string, seed: string): Item[] {
  const r = rng(seed);
  return shuffle(CORAN_QS.filter((q) => q.theme === theme), r).slice(0, ROUND).map((q) => {
    const options = shuffle([q.correct, ...q.wrong], r);
    return { q, options, correct: options.indexOf(q.correct) };
  });
}

function Verse({ r }: { r: string }) {
  const v = VERSES[r];
  const [s, a] = r.split(":");
  return (
    <figure className="rounded-xl bg-gold/10 p-3 text-sm">
      <div dir="rtl" lang="ar" className="max-h-32 overflow-y-auto font-arabic text-xl leading-loose">{v.ar}</div>
      <Glossed text={v.fr} className="mt-2 max-h-40 overflow-y-auto leading-relaxed" />
      <figcaption className="mt-2 text-xs text-muted">
        Coran {r} · trad. Hamidullah ·{" "}
        <a className="underline" href={`https://quran.com/${s}/${a}?translations=31`} target="_blank" rel="noopener noreferrer">vérifier sur quran.com ↗</a>
      </figcaption>
    </figure>
  );
}

export default function CoranQuiz() {
  const [best, setBest] = useState<Best>({});
  const [theme, setTheme] = useState<string | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  useSubScreen(theme !== null, () => setTheme(null));
  useEffect(() => { setBest(loadBest()); }, []);
  const counts = useMemo(() => Object.fromEntries(THEMES.map((t) => [t.id, CORAN_QS.filter((q) => q.theme === t.id).length])), []);

  function start(t: string) { setTheme(t); setItems(makeRound(t, `${t}-${Date.now()}`)); setI(0); setPicked(null); setScore(0); setDone(false); }
  function answer(k: number) { if (picked !== null) return; setPicked(k); if (k === items[i].correct) setScore((s) => s + 1); }
  function next() {
    if (i + 1 < items.length) { setI(i + 1); setPicked(null); return; }
    const b = loadBest();
    const cur = b[theme!] ?? { best: 0, plays: 0 };
    b[theme!] = { best: Math.max(cur.best, score), plays: cur.plays + 1 };
    try { localStorage.setItem(KEY, JSON.stringify(b)); } catch {}
    setBest(b); setDone(true);
  }

  if (theme === null) {
    return (
      <div className="space-y-3">
        {THEMES.map((t) => {
          const b = best[t.id];
          const n = Math.min(ROUND, counts[t.id]);
          return (
            <button key={t.id} onClick={() => start(t.id)} className="card w-full p-4 text-left transition hover:-translate-y-0.5 hover:border-primary/40">
              <div className="flex items-center justify-between">
                <div className="font-display text-xl font-semibold">{t.name}</div>
                <span className="text-xs text-muted">{counts[t.id]} questions</span>
              </div>
              <p className="mt-1 text-sm text-muted">{t.desc}</p>
              <p className="mt-2 text-xs text-primary">{b ? `Meilleur score : ${b.best}/${n} · ${b.plays} partie${b.plays > 1 ? "s" : ""}` : `${n} questions tirées au hasard`}</p>
            </button>
          );
        })}
        <p className="text-xs text-muted">
          Niveau 1 : le verset est affiché, tu lis et tu réponds. Niveau 2 : réponds de mémoire, le verset apparaît ensuite.
          Chaque réponse vient directement du texte du verset (quran.com). Formulation à relire par une personne de science.
        </p>
      </div>
    );
  }

  const name = THEMES.find((t) => t.id === theme)!.name;
  if (done) {
    const ratio = score / items.length;
    return (
      <div className="card space-y-4 p-6 text-center">
        <div className="text-sm text-muted">{name}</div>
        <div className="font-display text-5xl font-semibold">{score}/{items.length}</div>
        <p>{ratio >= 0.85 ? "Excellent, mā shāʾ Allāh !" : ratio >= 0.55 ? "Très bien, continue !" : "Bon début : relis les versets et rejoue."}</p>
        <div className="flex flex-col gap-2">
          <button className="btn btn-primary" onClick={() => start(theme)}>Rejouer ce thème</button>
          <button className="btn btn-ghost" onClick={() => setTheme(null)}>Changer de thème</button>
        </div>
      </div>
    );
  }

  const it = items[i];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <button onClick={() => setTheme(null)} className="hover:text-ink">← Thèmes</button>
        <span>{name} · niveau {it.q.level} · {i + 1}/{items.length}</span>
      </div>
      <div className="card space-y-4 p-5">
        {(it.q.level === 1 || picked !== null) && <Verse r={it.q.ref} />}
        <h2 className="font-display text-xl font-semibold leading-snug">{it.q.q}</h2>
        <div className="space-y-2">
          {it.options.map((o, k) => {
            const ok = picked !== null && k === it.correct;
            const bad = picked === k && k !== it.correct;
            return (
              <button key={k} onClick={() => answer(k)} disabled={picked !== null}
                className={cx("w-full rounded-xl border px-4 py-3 text-left transition",
                  picked === null && "border-line hover:border-primary/50",
                  ok && "border-primary bg-primary/10", bad && "border-red-400 bg-red-500/10",
                  picked !== null && !ok && !bad && "opacity-60")}>
                {o}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="rounded-xl bg-gold/10 p-3 text-sm"><strong>{picked === it.correct ? "Bonne réponse." : "Pas tout à fait."}</strong> Réponse : {it.q.correct}</div>
        )}
      </div>
      {picked !== null && <button className="btn btn-primary w-full" onClick={next}>{i + 1 < items.length ? "Question suivante" : "Voir mon score"}</button>}
    </div>
  );
}
