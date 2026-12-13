"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { Empty, MasteryBadge, PageHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { THEMES } from "@/content/hadiths";
import { normalize, squash } from "@/lib/quiz";
import { quizRate, recallRate } from "@/lib/stats";
import { frenchDate, shortDate } from "@/lib/dates";
import { cx } from "@/lib/utils";
import { QUALITY_LABEL } from "@/lib/srs";
import type { Hadith, Mastery } from "@/lib/types";

export default function Bibliotheque() {
  const { data, hadiths, isFavorite, toggleFavorite } = useNour();
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState("");
  const [level, setLevel] = useState<"" | Mastery>("");
  const [favOnly, setFavOnly] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const themes = useMemo(() => Array.from(new Set(hadiths.flatMap((h) => h.themes))).sort((a, b) => a.localeCompare(b, "fr")), [hadiths]);
  void THEMES;
  const items = useMemo(() => {
    const nq = normalize(q);
    return hadiths
      .filter((h) => data.progress[h.id])
      .filter((h) => !theme || h.themes.includes(theme))
      .filter((h) => !level || data.progress[h.id].mastery === level)
      .filter((h) => !favOnly || isFavorite("hadith", h.id))
      .filter((h) => {
        if (!nq && !q.trim()) return true;
        const hay = normalize([h.title, h.french, h.translit, h.explanation, h.lesson, h.narrator, h.themes.join(" "), h.references.map((r) => r.collection).join(" ")].join(" "));
        return (nq && hay.includes(nq)) || h.arabic.includes(q.trim());
      })
      .sort((a, b) => data.progress[b.id].discoveredAt.localeCompare(data.progress[a.id].discoveredAt));
  }, [hadiths, data.progress, q, theme, level, favOnly, isFavorite]);

  const total = Object.keys(data.progress).length;
  if (total === 0)
    return (
      <div>
        <PageHeader title="Ma bibliothèque" subtitle="Tous les hadiths que tu as découverts." />
        <Empty icon="library" title="Ta bibliothèque est vide" action={<Link href="/hadith" className="btn btn-primary">Découvrir le hadith du jour</Link>}>
          Chaque hadith découvert s'ajoute ici automatiquement.
        </Empty>
      </div>
    );

  return (
    <div className="space-y-5">
      <PageHeader title="Ma bibliothèque" subtitle={`${total} hadith${total > 1 ? "s" : ""} découvert${total > 1 ? "s" : ""} · ${hadiths.length - total} à découvrir au fil des jours`} />
      <div className="relative">
        <Icon name="search" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input className="input pl-11" type="search" placeholder="Rechercher un mot, un thème, un recueil… (français ou arabe)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher un hadith" />
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtres">
        <select className="input !w-auto !py-2 text-sm" value={theme} onChange={(e) => setTheme(e.target.value)} aria-label="Thème">
          <option value="">Tous les thèmes</option>
          {themes.map((t) => <option key={t}>{t}</option>)}
        </select>
        {([["", "Tous"], ["learn", "À apprendre"], ["progress", "En cours"], ["memorized", "Mémorisés"]] as const).map(([v, l]) => (
          <button key={v} onClick={() => setLevel(v as "" | Mastery)} className={cx("chip !text-sm", level === v && "chip-on")}>{l}</button>
        ))}
        <button onClick={() => setFavOnly(!favOnly)} className={cx("chip !text-sm", favOnly && "chip-on")} aria-pressed={favOnly}>
          <Icon name="heart" className="h-3.5 w-3.5" fill={favOnly} /> Favoris
        </button>
      </div>

      {items.length === 0 ? (
        <Empty icon="search" title="Aucun résultat">Essaie un autre mot ou retire un filtre.</Empty>
      ) : (
        <ul className="space-y-3">
          {items.map((h) => (
            <Row key={h.id} h={h} open={open === h.id} onToggle={() => setOpen(open === h.id ? null : h.id)} fav={isFavorite("hadith", h.id)} onFav={() => toggleFavorite("hadith", h.id)} />
          ))}
        </ul>
      )}
    </div>
  );
}

function Row({ h, open, onToggle, fav, onFav }: { h: Hadith; open: boolean; onToggle: () => void; fav: boolean; onFav: () => void }) {
  const { data } = useNour();
  const p = data.progress[h.id];
  return (
    <li className="card overflow-hidden">
      <div className="flex items-start gap-3 p-4">
        <button onClick={onToggle} className="min-w-0 flex-1 text-left" aria-expanded={open}>
          <p className="font-display text-xl leading-snug">{h.title}</p>
          <p lang="ar" dir="rtl" className="arabic mt-1 text-xl text-primary" style={{ lineHeight: 1.9 }}>{h.extractAr}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
            <MasteryBadge m={p.mastery} />
            {h.themes.map((t) => <span key={t} className="chip">{t}</span>)}
            <span>Découvert le {shortDate(p.discoveredAt)}</span>
          </div>
        </button>
        <button onClick={onFav} aria-pressed={fav} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"} className={cx("rounded-full p-2", fav ? "text-gold" : "text-muted")}>
          <Icon name="heart" className="h-5 w-5" fill={fav} />
        </button>
      </div>
      {open && (
        <div className="space-y-4 border-t border-line bg-soft/30 p-4 text-[15px] animate-fade">
          <p className="font-display text-lg">« {squash(h.french)} »</p>
          <p className="text-xs text-muted">{h.references.map((r) => `${r.collection} n° ${r.number}`).join(" · ")} — {h.grade}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-surface p-3">
              <p className="text-xs uppercase tracking-wide text-muted">Quiz</p>
              <p className="text-lg font-semibold">{quizRate(p) ?? "—"}{quizRate(p) !== null && " %"}</p>
              <p className="text-xs text-muted">{p.attempts.length} passage{p.attempts.length > 1 ? "s" : ""}</p>
            </div>
            <div className="rounded-xl bg-surface p-3">
              <p className="text-xs uppercase tracking-wide text-muted">Rappel en révision</p>
              <p className="text-lg font-semibold">{recallRate(p) ?? "—"}{recallRate(p) !== null && " %"}</p>
              <p className="text-xs text-muted">{p.reviews.length} révision{p.reviews.length > 1 ? "s" : ""} · prochaine : {frenchDate(p.nextReview).split(" ").slice(0, 3).join(" ")}</p>
            </div>
          </div>
          {(p.attempts.length > 0 || p.reviews.length > 0) && (
            <details>
              <summary className="cursor-pointer text-sm font-medium">Anciens résultats</summary>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {p.attempts.map((a, i) => <li key={"a" + i}>{shortDate(a.date)} · quiz : {a.correct}/{a.total}</li>)}
                {p.reviews.map((r, i) => <li key={"r" + i}>{shortDate(r.date)} · révision : {QUALITY_LABEL[r.quality]}</li>)}
              </ul>
            </details>
          )}
          <div className="flex flex-wrap gap-2">
            <Link href={`/hadith?id=${h.id}`} className="btn btn-primary btn-sm">Relire</Link>
            <Link href={`/questions?id=${h.id}`} className="btn btn-ghost btn-sm">Refaire les questions</Link>
            <Link href={`/revisions?id=${h.id}`} className="btn btn-ghost btn-sm">Réviser</Link>
          </div>
        </div>
      )}
    </li>
  );
}
