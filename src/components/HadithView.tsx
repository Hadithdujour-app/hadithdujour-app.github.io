"use client";

import { Glossed } from "./Glossed";
import { useEffect, useState } from "react";
import type { Hadith } from "@/lib/types";
import { useNour } from "@/lib/store";
import { Icon } from "./Icon";
import { Ornament } from "./Ornament";
import { speak, stopSpeaking, ttsSupported } from "@/lib/tts";
import { copyText, cx } from "@/lib/utils";
import { renderHadithCard } from "@/lib/share-card";
import { squash } from "@/lib/quiz";
import { sourceUrl } from "@/lib/sources";
import { VERIFIED } from "@/content/verified.gen";
import { HE_OVERRIDES } from "@/content/he.gen";

export function gradeColor(g: string) {
  return g === "Sahih" ? "bg-ok/15 text-ok border-ok/30" : g === "Hassan" ? "bg-gold/15 text-gold border-gold/40" : "bg-bad/15 text-bad border-bad/30";
}

export const quoted = (t: string) => (t.includes("«") ? squash(t) : `« ${squash(t)} »`);

export function refText(h: Hadith) {
  return h.references.map((r) => `${r.collection}, n° ${r.number}`).join(" · ");
}

export function hadithPlainText(h: Hadith) {
  return `${h.arabic}\n\n${quoted(h.french)}\n\n${h.narrator}\n${refText(h)} — ${h.grade}\n\nHadith du jour`;
}

export function ArabicBlock({ h, big = true }: { h: Hadith; big?: boolean }) {
  const { data } = useNour();
  const scale = data.settings.arabicSize;
  const len = h.arabic.length;
  const base = len > 160 ? 1.55 : len > 70 ? 1.9 : 2.3; // rem
  return (
    <p
      lang="ar"
      dir="rtl"
      className="arabic text-center text-ink"
      style={{ fontSize: `${(big ? base : base * 0.75) * scale}rem` }}
    >
      {h.arabic}
    </p>
  );
}

export function HadithActions({ h, compact = false }: { h: Hadith; compact?: boolean }) {
  const { isFavorite, toggleFavorite, data, setLearned, discover } = useNour();
  const [playing, setPlaying] = useState<"ar" | "fr" | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const fav = isFavorite("hadith", h.id);
  const learned = data.progress[h.id]?.learned;

  useEffect(() => () => stopSpeaking(), []);
  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(null), 2600);
  };

  const play = (lang: "ar" | "fr") => {
    if (playing === lang) {
      stopSpeaking();
      setPlaying(null);
      return;
    }
    if (!ttsSupported()) return flash("La lecture audio n'est pas disponible sur ce navigateur.");
    const ok = speak(lang === "ar" ? h.arabic : squash(h.french), lang === "ar" ? "ar-SA" : "fr-FR", () => setPlaying(null), lang === "ar" ? 0.75 : 0.95);
    if (!ok) return flash(lang === "ar" ? "Aucune voix arabe n'est installée sur cet appareil." : "Aucune voix française disponible.");
    setPlaying(lang);
  };

  const copy = async () => flash((await copyText(hadithPlainText(h))) ? "Hadith copié ✓" : "Copie impossible");
  const share = async () => {
    const text = hadithPlainText(h);
    if (navigator.share) {
      try {
        await navigator.share({ title: `Hadith du jour · ${h.title}`, text });
        return;
      } catch {}
    }
    flash((await copyText(text)) ? "Texte copié — colle-le où tu veux ✓" : "Partage impossible");
  };
  const card = async () => {
    try {
      flash("Création de la carte…");
      const blob = await renderHadithCard(h, { dark: document.documentElement.classList.contains("dark") });
      const file = new File([blob], `nour-${h.id}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: `Hadith du jour · ${h.title}` });
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        flash("Carte téléchargée ✓");
      }
    } catch {
      flash("Création de la carte impossible");
    }
  };

  const B = ({ onClick, icon, label, on }: { onClick: () => void; icon: string; label: string; on?: boolean }) => (
    <button onClick={onClick} className={cx("btn btn-sm", on ? "btn-gold" : "btn-ghost")} aria-pressed={on}>
      <Icon name={icon} className="h-4 w-4" fill={on && icon === "heart"} /> {!compact && label}
      {compact && <span className="sr-only">{label}</span>}
    </button>
  );
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        <B onClick={() => play("ar")} icon={playing === "ar" ? "stop" : "volume"} label={playing === "ar" ? "Arrêter" : "Écouter (arabe)"} on={playing === "ar"} />
        <B onClick={() => play("fr")} icon={playing === "fr" ? "stop" : "volume"} label={playing === "fr" ? "Arrêter" : "Écouter (français)"} on={playing === "fr"} />
        <B onClick={copy} icon="copy" label="Copier" />
        <B onClick={() => toggleFavorite("hadith", h.id)} icon="heart" label={fav ? "Favori" : "Ajouter aux favoris"} on={fav} />
        <B onClick={share} icon="share" label="Partager" />
        <B onClick={card} icon="image" label="Carte à partager" />
        <B
          onClick={() => {
            discover(h.id);
            setLearned(h.id, !learned);
          }}
          icon="check"
          label={learned ? "Appris ✓" : "Je l'ai appris"}
          on={!!learned}
        />
      </div>
      <p className="mt-2 h-5 text-center text-xs text-muted" role="status" aria-live="polite">
        {msg}
      </p>
    </div>
  );
}

export function SourceBadges({ h }: { h: Hadith }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
      <span className={cx("rounded-full border px-3 py-1 font-semibold", gradeColor(h.grade))}>{h.grade}</span>
      {h.references.map((r) => (
        <span key={r.collection + r.number} className="chip">
          {r.collection} · n° {r.number}
          {r.note ? ` (${r.note})` : ""}
          {sourceUrl(r) && (
            <a href={sourceUrl(r)!} target="_blank" rel="noopener noreferrer" className="ml-1.5 underline" aria-label={`Vérifier ${r.collection} n° ${r.number} sur sunnah.com (nouvel onglet)`}>
              vérifier ↗
            </a>
          )}
        </span>
      ))}
    </div>
  );
}

/** Source consultée pour ce hadith : lien vers la fiche de l'Encyclopédie du Hadith. */
export function SourceLink({ h }: { h: Hadith }) {
  const v = VERIFIED[h.id];
  if (!v) return null;
  const fromHe = !!HE_OVERRIDES[h.id.replace("-", ":")];
  return (
    <p className="mt-3 text-center text-xs text-muted">
      Source :{" "}
      <a href={`https://hadeethenc.com/fr/browse/hadith/${v.he}`} target="_blank" rel="noopener noreferrer" className="underline">
        Encyclopédie du Hadith, fiche n° {v.he} ↗
      </a>
      {v.attribution ? ` (${v.attribution})` : ""}.{" "}
      {fromHe ? "Traduction, transmetteur et commentaire repris de cette fiche." : "Texte arabe et degré confirmés par cette fiche."}
    </p>
  );
}

/** Texte du hadith : arabe, translittération, traduction, source. */
export function HadithText({ h }: { h: Hadith }) {
  const { data, updateSettings } = useNour();
  return (
    <div className="card relative overflow-hidden px-5 py-8 md:px-10">
      <div className="pattern pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative">
        <p className="text-center text-sm text-muted">{h.narrator} rapporte que le Prophète ﷺ a dit :</p>
        <div className="my-6">
          <ArabicBlock h={h} />
        </div>
        <Ornament className="my-5" />
        {h.translit && data.settings.showTranslit && (
          <p className="mb-5 text-center text-[15px] italic leading-relaxed text-muted">{h.translit}</p>
        )}
        <Glossed text={quoted(h.french)} className="text-center font-display text-[1.45rem] leading-snug text-ink md:text-[1.65rem]" />
        <div className="mt-6">
          <SourceBadges h={h} />
          <SourceLink h={h} />
          <p className="mt-2 text-center text-xs text-muted">{h.gradeNote}</p>
        </div>
        {h.translit && (
          <div className="mt-5 flex justify-center">
            <button
              className="text-xs text-muted underline"
              onClick={() => updateSettings({ showTranslit: !data.settings.showTranslit })}
            >
              {data.settings.showTranslit ? "Masquer la translittération" : "Afficher la translittération"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-xs italic text-muted">{children}</p>;
}
