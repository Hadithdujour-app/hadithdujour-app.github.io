"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useNour } from "@/lib/store";
import { Icon } from "./Icon";
import { Logo } from "./Ornament";
import { Reminders } from "./Reminders";
import { OfflineSupport } from "./Offline";
import { cx } from "@/lib/utils";

const MAIN = [
  { href: "/", label: "Accueil", icon: "home" },
  { href: "/hadith", label: "Hadith du jour", icon: "book" },
  { href: "/questions", label: "Mes questions", icon: "question" },
  { href: "/revisions", label: "Mes révisions", icon: "repeat" },
  { href: "/salle", label: "Salle de mémorisation", icon: "grid" },
  { href: "/bibliotheque", label: "Ma bibliothèque", icon: "library" },
  { href: "/favoris", label: "Mes favoris", icon: "heart" },
  { href: "/evolution", label: "Mon évolution", icon: "chart" },
  { href: "/profil", label: "Mon profil", icon: "user" },
  { href: "/a-propos", label: "À propos", icon: "info" },
];
const TABS = [
  { href: "/", label: "Accueil", icon: "home" },
  { href: "/hadith", label: "Hadith", icon: "book" },
  { href: "/revisions", label: "Réviser", icon: "repeat" },
  { href: "/salle", label: "Jeux", icon: "grid" },
];

function active(path: string, href: string) {
  const p = path.replace(/\/$/, "") || "/";
  return href === "/" ? p === "/" : p === href || p.startsWith(href + "/");
}

export function SaveIndicator({ compact = false }: { compact?: boolean }) {
  const { saveStatus, mode, retrySave } = useNour();
  if (saveStatus === "idle") return null;
  const map = {
    saving: { t: "Enregistrement…", c: "text-muted", i: "cloud" },
    saved: { t: mode === "cloud" ? "Enregistré" : "Enregistré sur cet appareil", c: "text-ok", i: "check" },
    error: { t: "Enregistrement en attente — nouvelle tentative…", c: "text-bad", i: "alert" },
  } as const;
  const m = map[saveStatus];
  return (
    <span className={cx("inline-flex items-center gap-1.5 text-xs", m.c)} role="status" aria-live="polite">
      <Icon name={m.i} className="h-3.5 w-3.5" />
      <span className={compact ? "sr-only" : ""}>{m.t}</span>
      {saveStatus === "error" && (
        <button onClick={retrySave} className="underline">
          réessayer
        </button>
      )}
    </span>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  const { ready, due, mode, supabaseConfigured, user, isAdmin, stats } = useNour();
  const [more, setMore] = useState(false);

  const nav = isAdmin ? [...MAIN, { href: "/admin", label: "Administration", icon: "shield" }] : MAIN;
  const moreItems = nav.filter((n) => !TABS.some((t) => t.href === n.href) && n.href !== "/hadith");

  return (
    <div className="min-h-dvh md:flex">
      <Reminders />
      {/* Barre latérale (ordinateur) */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-surface/70 px-4 py-6 md:flex">
        <Link href="/" className="px-2" aria-label="NOUR – accueil">
          <Logo />
        </Link>
        <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Navigation principale">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(path, n.href) ? "page" : undefined}
              className={cx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] transition",
                active(path, n.href) ? "bg-primary/10 font-medium text-primary" : "text-muted hover:bg-soft hover:text-ink",
              )}
            >
              <Icon name={n.icon} className="h-5 w-5" />
              <span className="flex-1">{n.label}</span>
              {n.href === "/revisions" && due.length > 0 && (
                <span className="rounded-full bg-gold/20 px-2 py-0.5 text-xs font-semibold text-gold">{due.length}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-4 space-y-2 border-t border-line pt-4 text-xs">
          <div className="flex items-center gap-1.5 text-muted">
            <Icon name="flame" className="h-3.5 w-3.5 text-gold" /> {stats.streak} jour{stats.streak > 1 ? "s" : ""} consécutif{stats.streak > 1 ? "s" : ""}
          </div>
          <SaveIndicator />
          {!user && (
            <Link href="/connexion" className="block text-primary underline">
              {supabaseConfigured ? "Se connecter / créer un compte" : "Mode local"}
            </Link>
          )}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* En-tête mobile */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-bg/85 px-4 py-3 backdrop-blur md:hidden">
          <Link href="/" aria-label="NOUR – accueil">
            <Logo size={30} />
          </Link>
          <div className="flex items-center gap-3">
            <SaveIndicator compact />
            <span className="inline-flex items-center gap-1 text-sm font-medium text-gold">
              <Icon name="flame" className="h-4 w-4" />
              {stats.streak}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-16 md:pt-10">
          {!ready ? <Splash /> : (
            <>
              <OfflineSupport />
              {mode === "local" && <LocalBanner configured={supabaseConfigured} />}
              {children}
            </>
          )}
        </main>
      </div>

      {/* Navigation mobile */}
      <nav
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur md:hidden"
        aria-label="Navigation principale"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {TABS.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active(path, t.href) ? "page" : undefined}
                className={cx("relative flex flex-col items-center gap-0.5 py-2.5 text-[11px]", active(path, t.href) ? "text-primary" : "text-muted")}
              >
                <Icon name={t.icon} className="h-6 w-6" />
                {t.label}
                {t.href === "/revisions" && due.length > 0 && (
                  <span className="absolute right-[26%] top-1.5 rounded-full bg-gold px-1.5 text-[10px] font-bold leading-4 text-white">{due.length}</span>
                )}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={() => setMore(true)}
              className={cx("flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px]", more ? "text-primary" : "text-muted")}
              aria-haspopup="dialog"
            >
              <Icon name="more" className="h-6 w-6" />
              Plus
            </button>
          </li>
        </ul>
      </nav>

      {more && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Plus de pages">
          <button className="absolute inset-0 bg-black/40" onClick={() => setMore(false)} aria-label="Fermer" />
          <div className="safe-bottom absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-line bg-surface p-5 pop">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
            <ul className="grid grid-cols-2 gap-2">
              {moreItems.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setMore(false)}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-soft/50 px-4 py-3.5 text-sm font-medium"
                  >
                    <Icon name={n.icon} className="h-5 w-5 text-primary" />
                    {n.label}
                  </Link>
                </li>
              ))}
              {!user && supabaseConfigured && (
                <li>
                  <Link href="/connexion" onClick={() => setMore(false)} className="flex items-center gap-3 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3.5 text-sm font-medium text-primary">
                    <Icon name="lock" className="h-5 w-5" /> Se connecter
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function Splash() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-muted animate-fade">
      <Logo size={56} withText={false} />
      <p className="font-display text-xl">Chargement…</p>
    </div>
  );
}

function LocalBanner({ configured }: { configured: boolean }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-ink">
      <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
      <p>
        {configured ? (
          <>
            Tu n'es pas connecté : tes données restent <strong>sur cet appareil uniquement</strong>.{" "}
            <Link href="/connexion" className="font-medium text-primary underline">
              Crée un compte
            </Link>{" "}
            pour les retrouver partout.
          </>
        ) : (
          <>
            <strong>Mode local :</strong> la base de données Supabase n'est pas encore connectée. Tes données sont conservées dans ce
            navigateur seulement (pas de synchronisation entre appareils).
          </>
        )}
      </p>
    </div>
  );
}
