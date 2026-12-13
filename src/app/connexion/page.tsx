"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { PageHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { cx } from "@/lib/utils";

export default function Connexion() {
  const { supabaseConfigured, user, signIn, signUp, resetPassword } = useNour();
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up" | "reset">("in");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);

  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  if (!supabaseConfigured)
    return (
      <div>
        <PageHeader title="Connexion" />
        <div className="card space-y-3 p-6">
          <p className="flex items-center gap-2 font-semibold text-gold"><Icon name="alert" className="h-5 w-5" /> Base de données non connectée</p>
          <p className="text-[15px]">
            Les comptes utilisateurs nécessitent un projet Supabase. Tant qu'il n'est pas configuré, Hadith du jour fonctionne en mode local : tes données sont
            sauvegardées automatiquement dans ce navigateur, mais pas synchronisées entre appareils.
          </p>
          <p className="text-sm text-muted">
            Pour activer les comptes : crée un projet Supabase, exécute <code>supabase/migrations/0001_schema.sql</code>, puis renseigne
            <code> NEXT_PUBLIC_SUPABASE_URL</code> et <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (voir le README).
          </p>
          <Link href="/" className="btn btn-primary w-fit">Continuer en mode local</Link>
        </div>
      </div>
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const err = mode === "in" ? await signIn(email, pw) : mode === "up" ? await signUp(email, pw, name) : await resetPassword(email);
    setBusy(false);
    if (err) setMsg({ ok: false, t: translate(err) });
    else if (mode === "up") setMsg({ ok: true, t: "Compte créé. Si la confirmation par e-mail est activée, clique sur le lien reçu puis connecte-toi." });
    else if (mode === "reset") setMsg({ ok: true, t: "Si cette adresse existe, un e-mail de réinitialisation vient d'être envoyé." });
  };

  return (
    <div className="mx-auto max-w-md">
      <PageHeader title={mode === "in" ? "Se connecter" : mode === "up" ? "Créer mon compte" : "Mot de passe oublié"} subtitle="Pour retrouver tes progrès sur tous tes appareils." />
      <div className="mb-4 grid grid-cols-2 rounded-full bg-soft p-1 text-sm font-medium">
        {([["in", "Connexion"], ["up", "Inscription"]] as const).map(([m, l]) => (
          <button key={m} onClick={() => { setMode(m); setMsg(null); }} className={cx("rounded-full py-2 transition", mode === m ? "bg-surface shadow-card" : "text-muted")}>{l}</button>
        ))}
      </div>
      <form onSubmit={submit} className="card space-y-4 p-6">
        {mode === "up" && (
          <div><label className="label" htmlFor="n">Prénom (facultatif)</label><input id="n" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" /></div>
        )}
        <div><label className="label" htmlFor="e">Adresse e-mail</label><input id="e" className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
        {mode !== "reset" && (
          <div><label className="label" htmlFor="p">Mot de passe</label><input id="p" className="input" type="password" required minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={mode === "up" ? "new-password" : "current-password"} />
            {mode === "up" && <p className="mt-1 text-xs text-muted">8 caractères minimum.</p>}</div>
        )}
        {msg && <p role="alert" className={cx("rounded-xl px-3 py-2 text-sm", msg.ok ? "bg-ok/10 text-ok" : "bg-bad/10 text-bad")}>{msg.t}</p>}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? "…" : mode === "in" ? "Me connecter" : mode === "up" ? "Créer mon compte" : "Envoyer le lien"}</button>
        {mode === "in" && <button type="button" className="w-full text-center text-sm text-muted underline" onClick={() => setMode("reset")}>Mot de passe oublié ?</button>}
      </form>
      <p className="mt-4 text-center text-xs text-muted">Si tu as déjà utilisé Hadith du jour sans compte sur cet appareil, tes données seront rattachées à ton compte à la première connexion.</p>
    </div>
  );
}

function translate(m: string) {
  if (/Invalid login/i.test(m)) return "E-mail ou mot de passe incorrect.";
  if (/already registered/i.test(m)) return "Cette adresse est déjà inscrite : connecte-toi.";
  if (/Email not confirmed/i.test(m)) return "Confirme d'abord ton adresse e-mail (lien reçu par courrier).";
  if (/at least/i.test(m)) return "Le mot de passe est trop court (8 caractères minimum).";
  return m;
}
