"use client";
import type { DailyItem } from "@/lib/types";
import { Icon } from "./Icon";
import { cx } from "@/lib/utils";

export const favType = (e: DailyItem) => (e.kind === "verse" ? "verse" : e.kind === "dua" ? "dua" : "teaching") as "verse" | "dua" | "teaching";

const KIND_LABEL = { verse: "Verset du Coran", dua: "Invocation", action: "Bonne action du jour", teaching: "Enseignement" } as const;
const KIND_ICON = { verse: "book", dua: "sparkle", action: "heart", teaching: "info" } as const;

export function ExtraCard({ item, fav, onFav }: { item: DailyItem; fav?: boolean; onFav?: () => void }) {
  return (
    <article className="card flex flex-col p-5">
      <div className="mb-2 flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
          <Icon name={KIND_ICON[item.kind]} className="h-3.5 w-3.5" /> {KIND_LABEL[item.kind]}
        </p>
        {onFav && item.kind !== "action" && (
          <button onClick={onFav} aria-pressed={fav} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"} className={cx("rounded-full p-1.5", fav ? "text-gold" : "text-muted hover:text-ink")}>
            <Icon name="heart" className="h-4 w-4" fill={fav} />
          </button>
        )}
      </div>
      <h3 className="font-display text-xl leading-snug">{item.title}</h3>
      {item.arabic && (
        <p lang="ar" dir="rtl" className="arabic my-2 text-[1.45rem] text-primary" style={{ lineHeight: 2 }}>{item.arabic}</p>
      )}
      <p className="text-[15px] leading-relaxed text-ink/90">{item.french}</p>
      {(item.source || item.note) && (
        <p className="mt-2 text-xs text-muted">{item.source}{item.source && item.note ? " · " : ""}{item.note}</p>
      )}
    </article>
  );
}
