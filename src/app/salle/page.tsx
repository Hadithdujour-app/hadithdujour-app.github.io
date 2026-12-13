"use client";
import { useSubScreen } from "@/lib/useSubScreen";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { buildGame, buildPairs, GAMES, type GameId, type Pair } from "@/lib/games";
import { Bilan, QuizRunner, type Answer } from "@/components/QuizRunner";
import { Empty, PageHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { ArabicBlock } from "@/components/HadithView";
import { shuffle, rng, squash } from "@/lib/quiz";
import type { Hadith, Question } from "@/lib/types";
import { cx } from "@/lib/utils";

export default function Salle() {
  const { data, hadiths, day } = useNour();
  const [game, setGame] = useState<GameId | null>(null);
  const [round, setRound] = useState(0);
  useSubScreen(game !== null, () => setGame(null));
  const discovered = useMemo(() => hadiths.filter((h) => data.progress[h.id]), [hadiths, data.progress]);

  if (discovered.length === 0)
    return (
      <div>
        <PageHeader title="La salle de mémorisation" subtitle="De petits jeux pour réviser les hadiths que tu as déjà découverts." />
        <Empty icon="grid" title="Découvre d'abord un hadith" action={<Link href="/hadith" className="btn btn-primary">Découvrir le hadith du jour</Link>}>
          Les jeux utilisent les hadiths de ta bibliothèque.
        </Empty>
      </div>
    );

  if (game)
    return (
      <div>
        <PageHeader title={GAMES.find((g) => g.id === game)!.title} back={{ label: "Tous les jeux", onClick: () => setGame(null) }} />
        <Play key={`${game}-${round}`} game={game} discovered={discovered} all={hadiths} seed={`${day}|${round}`} onAgain={() => setRound((r) => r + 1)} onExit={() => setGame(null)} />
      </div>
    );

  return (
    <div className="space-y-6">
      <PageHeader title="La salle de mémorisation" subtitle="Des jeux courts, sans chrono ni classement. Ils complètent tes révisions mais ne remplacent pas le calendrier de répétition." />
      <ul className="grid gap-3 sm:grid-cols-2">
        {GAMES.map((g) => (
          <li key={g.id}>
            <button onClick={() => setGame(g.id)} className="card flex h-full w-full items-start gap-4 p-5 text-left transition hover:-translate-y-0.5 hover:border-primary/50">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary"><Icon name={g.icon} className="h-6 w-6" /></span>
              <span>
                <span className="block font-display text-xl">{g.title}</span>
                <span className="text-sm text-muted">{g.text}</span>
                <span className="mt-2 block text-xs text-gold">{g.minutes}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Play({ game, discovered, all, seed, onAgain, onExit }: { game: GameId; discovered: Hadith[]; all: Hadith[]; seed: string; onAgain: () => void; onExit: () => void }) {
  if (game === "recite") return <Recite discovered={discovered} onAgain={onAgain} onExit={onExit} />;
  if (game === "match") return <Match discovered={discovered} all={all} seed={seed} onAgain={onAgain} onExit={onExit} />;
  return <QuestionGame game={game} discovered={discovered} all={all} seed={seed} onAgain={onAgain} onExit={onExit} />;
}

function Done({ onAgain, onExit }: { onAgain: () => void; onExit: () => void }) {
  return (
    <div className="mt-2 flex flex-wrap justify-center gap-3">
      <button className="btn btn-primary" onClick={onAgain}>Rejouer</button>
      <button className="btn btn-ghost" onClick={onExit}>Autres jeux</button>
    </div>
  );
}

function QuestionGame({ game, discovered, all, seed, onAgain, onExit }: { game: GameId; discovered: Hadith[]; all: Hadith[]; seed: string; onAgain: () => void; onExit: () => void }) {
  const { recordQuiz } = useNour();
  const qs = useMemo<Question[]>(() => buildGame(game, discovered, all, seed), [game, discovered, all, seed]);
  const [answers, setAnswers] = useState<Answer[] | null>(null);
  if (!qs.length) return <Empty title="Pas assez de contenu pour ce jeu">Découvre encore quelques hadiths.</Empty>;
  if (answers)
    return <Bilan questions={qs} answers={answers} extra={<Done onAgain={onAgain} onExit={onExit} />} />;
  return (
    <QuizRunner
      questions={qs}
      onFinish={(a) => {
        recordQuiz({ kind: "game", game, correct: a.filter((x) => x.ok).length, total: a.length, answers: a });
        setAnswers(a);
      }}
    />
  );
}

function Recite({ discovered, onAgain, onExit }: { discovered: Hadith[]; onAgain: () => void; onExit: () => void }) {
  const { recordQuiz } = useNour();
  const [h, setH] = useState<Hadith | null>(discovered.length === 1 ? discovered[0] : null);
  const [shown, setShown] = useState(false);
  const [res, setRes] = useState<number | null>(null);
  if (!h)
    return (
      <div className="space-y-3">
        <p className="text-muted">Quel hadith veux-tu réciter ?</p>
        {discovered.map((d) => (
          <button key={d.id} onClick={() => setH(d)} className="card block w-full p-4 text-left hover:border-primary/50">{d.title}</button>
        ))}
      </div>
    );
  return (
    <div className="card space-y-4 p-6 text-center">
      <h2 className="font-display text-2xl">{h.title}</h2>
      <p>Récite le hadith à voix haute <strong>sans regarder</strong>. Quand tu es prêt, affiche le texte pour te corriger.</p>
      <p className="text-sm text-muted">Indice : « {h.quiz.gist} »</p>
      {!shown ? (
        <button className="btn btn-primary" onClick={() => setShown(true)}><Icon name="eye" className="h-4 w-4" /> Afficher le texte</button>
      ) : (
        <>
          <ArabicBlock h={h} />
          <p className="font-display text-xl">« {squash(h.french)} »</p>
          {res === null ? (
            <div className="flex flex-wrap justify-center gap-2">
              {[["Tout, sans erreur", 2], ["L'essentiel", 1], ["J'ai eu du mal", 0]].map(([l, v]) => (
                <button key={l as string} className="btn btn-soft btn-sm" onClick={() => { setRes(v as number); recordQuiz({ kind: "game", game: "recite", hadithId: h.id, correct: v as number, total: 2 }); }}>{l}</button>
              ))}
            </div>
          ) : (
            <>
              <p className="text-ok">{res === 2 ? "Qu'Allah t'en facilite la mémorisation !" : res === 1 ? "Bon travail : encore une ou deux répétitions." : "Pas de souci : relis-le et reviens, la répétition fait le travail."}</p>
              <Done onAgain={onAgain} onExit={onExit} />
            </>
          )}
        </>
      )}
    </div>
  );
}

function Match({ discovered, all, seed, onAgain, onExit }: { discovered: Hadith[]; all: Hadith[]; seed: string; onAgain: () => void; onExit: () => void }) {
  const { recordQuiz } = useNour();
  const pairs = useMemo<Pair[]>(() => buildPairs(discovered, all, seed), [discovered, all, seed]);
  const rights = useMemo(() => shuffle(pairs, rng(seed + "r")), [pairs, seed]);
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [saved, setSaved] = useState(false);
  const done = matched.length === pairs.length;
  useEffect(() => {
    if (done && !saved) {
      setSaved(true);
      recordQuiz({ kind: "game", game: "match", correct: Math.max(0, pairs.length - mistakes), total: pairs.length });
    }
  }, [done, saved, pairs.length, mistakes, recordQuiz]);
  const pickRight = (id: string) => {
    if (!sel || matched.includes(id)) return;
    if (sel === id) { setMatched([...matched, id]); setSel(null); }
    else { setMistakes((m) => m + 1); setWrong(id); setTimeout(() => setWrong(null), 600); }
  };
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">Touche une phrase, puis l'enseignement qui lui correspond.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          {pairs.map((p) => (
            <button key={p.id} disabled={matched.includes(p.id)} onClick={() => setSel(p.id)} className={cx("w-full rounded-2xl border px-4 py-3 text-left text-[15px] transition", matched.includes(p.id) ? "border-ok bg-ok/10 opacity-70" : sel === p.id ? "border-primary bg-primary/10" : "border-line bg-surface")}>
              « {p.left} »
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {rights.map((p) => (
            <button key={p.id} disabled={matched.includes(p.id)} onClick={() => pickRight(p.id)} className={cx("w-full rounded-2xl border px-4 py-3 text-left text-[15px] transition", matched.includes(p.id) ? "border-ok bg-ok/10 opacity-70" : wrong === p.id ? "border-bad bg-bad/10" : "border-line bg-surface hover:border-gold")}>
              {p.right}
            </button>
          ))}
        </div>
      </div>
      {done && (
        <div className="card pop p-6 text-center">
          <p className="font-display text-2xl">Bravo !</p>
          <p className="mb-3 text-muted">{mistakes === 0 ? "Sans aucune erreur." : `${mistakes} erreur${mistakes > 1 ? "s" : ""} en chemin — c'est ainsi qu'on apprend.`}</p>
          <Done onAgain={onAgain} onExit={onExit} />
        </div>
      )}
    </div>
  );
}
