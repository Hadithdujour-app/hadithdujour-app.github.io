"use client";

import Link from "next/link";
import { useNour } from "@/lib/store";
import { Empty, PageHeader } from "@/components/ui";
import { ExtraCard, favType } from "@/components/ExtraCard";
import { Icon } from "@/components/Icon";
import { squash } from "@/lib/quiz";

export default function Favoris() {
  const { data, hadiths, daily, toggleFavorite, isFavorite } = useNour();
  const hs = data.favorites.filter((f) => f.itemType === "hadith").map((f) => hadiths.find((h) => h.id === f.itemId)).filter(Boolean);
  const ex = data.favorites.filter((f) => f.itemType !== "hadith").map((f) => daily.find((d) => d.id === f.itemId)).filter(Boolean);
  if (hs.length + ex.length === 0)
    return (
      <div>
        <PageHeader title="Mes favoris" subtitle="Les contenus que tu as enregistrés." />
        <Empty icon="heart" title="Aucun favori pour l'instant">Touche le cœur sur un hadith, un verset ou une invocation pour le retrouver ici.</Empty>
      </div>
    );
  return (
    <div className="space-y-8">
      <PageHeader title="Mes favoris" subtitle="Les contenus que tu as enregistrés." />
      {hs.length > 0 && (
        <section>
          <h2 className="section-title mb-3">Hadiths</h2>
          <ul className="space-y-3">
            {hs.map((h) => h && (
              <li key={h.id} className="card flex items-start gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <Link href={`/hadith?id=${h.id}`} className="font-display text-xl hover:underline">{h.title}</Link>
                  <p lang="ar" dir="rtl" className="arabic text-xl text-primary" style={{ lineHeight: 1.9 }}>{h.extractAr}</p>
                  <p className="text-sm text-muted">« {squash(h.french).slice(0, 140)}{squash(h.french).length > 140 ? "…" : ""} »</p>
                </div>
                <button onClick={() => toggleFavorite("hadith", h.id)} aria-label="Retirer des favoris" className="rounded-full p-2 text-gold"><Icon name="heart" fill className="h-5 w-5" /></button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {ex.length > 0 && (
        <section>
          <h2 className="section-title mb-3">Versets, invocations et rappels</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {ex.map((e) => e && <ExtraCard key={e.id} item={e} fav={isFavorite(favType(e), e.id)} onFav={() => toggleFavorite(favType(e), e.id)} />)}
          </div>
        </section>
      )}
    </div>
  );
}
