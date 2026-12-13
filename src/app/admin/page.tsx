"use client";
import { useSubScreen } from "@/lib/useSubScreen";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useNour } from "@/lib/store";
import { PageHeader } from "@/components/ui";
import { HadithText } from "@/components/HadithView";
import { Icon } from "@/components/Icon";
import { validateHadith } from "@/lib/validate";
import { buildQuestions, COLLECTIONS } from "@/lib/quiz";
import { HADITHS } from "@/content/hadiths";
import type { Hadith, QuizBundle } from "@/lib/types";
import { cx } from "@/lib/utils";

type Status = "draft" | "pending" | "published";
type Checks = { arabic: boolean; translation: boolean; reference: boolean; grade: boolean };

interface Draft {
  h: Hadith;
  status: Status;
  publishDate: string;
  checks: Checks;
  quizJson: string;
  customJson: string;
  isNew: boolean;
}

const TEMPLATE_QUIZ: QuizBundle = {
  gist: "", wrongGists: ["", "", ""],
  vocab: [{ term: "", definition: "", wrong: ["", ""] }, { term: "", definition: "", wrong: ["", ""] }],
  trueFalse: [{ statement: "", answer: true, why: "" }, { statement: "", answer: false, why: "" }],
  comprehension: [
    { q: "", options: ["", "", ""], correct: 0, why: "" },
    { q: "", options: ["", "", ""], correct: 0, why: "" },
  ],
  situation: { text: "", options: ["", "", ""], correct: 0, why: "" },
  blanks: [[], [], []], order: ["", ""], freeAnswer: "", freeKeys: [],
};

const emptyDraft = (): Draft => ({
  h: {
    id: "", title: "", themes: [], narrator: "", intro: "", arabic: "", extractAr: "", translit: "", french: "",
    references: [{ collection: "Sahih Al-Bukhari", number: "" }], grade: "Sahih", gradeNote: "",
    explanation: "", lesson: "", example: "", reflection: "", quiz: TEMPLATE_QUIZ,
  },
  status: "draft", publishDate: "", checks: { arabic: false, translation: false, reference: false, grade: false },
  quizJson: JSON.stringify(TEMPLATE_QUIZ, null, 2), customJson: "[]", isNew: true,
});

export default function Admin() {
  const { user, isAdmin, ready, supabaseConfigured } = useNour();
  const [rows, setRows] = useState<Draft[]>([]);
  const [cur, setCur] = useState<Draft | null>(null);
  useSubScreen(cur !== null, () => setCur(null));
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("hadiths").select("*, hadith_references(*), questions(*)").order("created_at", { ascending: false });
    if (error) return setMsg({ ok: false, t: error.message });
    setRows(
      (data ?? []).map((r: any): Draft => ({
        isNew: false,
        status: r.status,
        publishDate: r.publish_date ?? "",
        checks: { arabic: false, translation: false, reference: false, grade: false, ...(r.checks ?? {}) },
        quizJson: JSON.stringify(r.quiz, null, 2),
        customJson: JSON.stringify((r.questions ?? []).map((q: any) => ({ position: q.position, question: q.payload })), null, 2),
        h: {
          id: r.id, title: r.title, themes: r.themes ?? [], narrator: r.narrator, intro: r.intro, arabic: r.arabic, extractAr: r.extract_ar,
          translit: r.translit, french: r.french, grade: r.grade, gradeNote: r.grade_note, explanation: r.explanation, lesson: r.lesson,
          example: r.example, reflection: r.reflection, quiz: r.quiz,
          references: (r.hadith_references ?? []).sort((a: any, b: any) => a.position - b.position).map((x: any) => ({ collection: x.collection, number: x.number, note: x.note ?? undefined })),
        },
      })),
    );
  }, []);
  useEffect(() => { if (isAdmin) void load(); }, [isAdmin, load]);

  if (!ready) return null;
  if (!supabaseConfigured)
    return <Notice title="Administration indisponible">L'interface d'administration nécessite Supabase (voir README). Sans base de données, le contenu se modifie dans <code>src/content/</code>.</Notice>;
  if (!user) return <Notice title="Connexion requise"><Link className="btn btn-primary btn-sm mt-3" href="/connexion">Se connecter</Link></Notice>;
  if (!isAdmin) return <Notice title="Accès réservé">Ton compte n'a pas le rôle administrateur. Pour le donner : voir README (« Créer le premier administrateur »).</Notice>;

  const parsed = (d: Draft) => {
    let quiz: QuizBundle, custom: Hadith["customQuestions"];
    try { quiz = JSON.parse(d.quizJson); } catch { return { err: "Kit de questions : JSON invalide." } as const; }
    try { custom = JSON.parse(d.customJson); } catch { return { err: "Questions personnalisées : JSON invalide." } as const; }
    return { h: { ...d.h, quiz, customQuestions: custom }, err: null } as const;
  };

  const problems = (d: Draft | null) => {
    if (!d) return [];
    const p = parsed(d);
    return p.err ? [p.err] : validateHadith(p.h);
  };

  const save = async (status: Status) => {
    if (!cur || !supabase) return;
    const p = parsed(cur);
    if (p.err) return setMsg({ ok: false, t: p.err });
    const errs = validateHadith(p.h);
    if (status !== "draft" && errs.length) return setMsg({ ok: false, t: "Corrige d'abord : " + errs.join(" · ") });
    if (status === "published" && !Object.values(cur.checks).every(Boolean))
      return setMsg({ ok: false, t: "Publication impossible : coche les 4 vérifications (arabe, traduction, référence, degré)." });
    if (!p.h.id.match(/^[a-z0-9-]+$/)) return setMsg({ ok: false, t: "Identifiant : minuscules, chiffres et tirets uniquement." });
    setBusy(true);
    const h = p.h;
    const base = {
      id: h.id, title: h.title, themes: h.themes, narrator: h.narrator, intro: h.intro, arabic: h.arabic, extract_ar: h.extractAr,
      translit: h.translit, french: h.french, grade: h.grade, grade_note: h.gradeNote, explanation: h.explanation, lesson: h.lesson,
      example: h.example, reflection: h.reflection, quiz: h.quiz, status, publish_date: cur.publishDate || null, checks: cur.checks,
      reviewed_by: status === "published" ? user.id : null, reviewed_at: status === "published" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    };
    const r1 = await supabase.from("hadiths").upsert(base);
    if (r1.error) { setBusy(false); return setMsg({ ok: false, t: r1.error.message }); }
    await supabase.from("hadith_references").delete().eq("hadith_id", h.id);
    const r2 = await supabase.from("hadith_references").insert(h.references.map((x, i) => ({ hadith_id: h.id, position: i, collection: x.collection, number: x.number, note: x.note ?? null })));
    await supabase.from("questions").delete().eq("hadith_id", h.id);
    const custom = (h.customQuestions ?? []).map((c) => ({ hadith_id: h.id, position: c.position, kind: c.question.type, payload: c.question }));
    const r3 = custom.length ? await supabase.from("questions").insert(custom) : { error: null };
    setBusy(false);
    const e = r2.error ?? r3.error;
    if (e) return setMsg({ ok: false, t: "Hadith enregistré, mais : " + e.message });
    setMsg({ ok: true, t: status === "published" ? "Publié ✓" : status === "pending" ? "Envoyé en vérification ✓" : "Brouillon enregistré ✓" });
    setCur({ ...cur, status, isNew: false });
    void load();
  };

  const importBundled = async () => {
    if (!supabase) return;
    const have = new Set(rows.map((r) => r.h.id));
    const todo = HADITHS.filter((h) => !have.has(h.id));
    if (!todo.length) return setMsg({ ok: true, t: "Tous les hadiths embarqués sont déjà en base." });
    setBusy(true);
    let done = 0;
    for (let i = 0; i < todo.length; i += 20) {
      const part = todo.slice(i, i + 20);
      const r1 = await supabase.from("hadiths").upsert(part.map((h) => ({
        id: h.id, title: h.title, themes: h.themes, narrator: h.narrator, intro: h.intro, arabic: h.arabic, extract_ar: h.extractAr,
        translit: h.translit, french: h.french, grade: h.grade, grade_note: h.gradeNote, explanation: h.explanation, lesson: h.lesson,
        example: h.example, reflection: h.reflection, quiz: h.quiz, status: "pending",
      })), { onConflict: "id", ignoreDuplicates: true });
      if (r1.error) { setBusy(false); return setMsg({ ok: false, t: `Import interrompu après ${done} hadiths : ${r1.error.message}` }); }
      const refs = part.flatMap((h) => h.references.map((x, k) => ({ hadith_id: h.id, position: k, collection: x.collection, number: x.number, note: x.note ?? null })));
      const r2 = await supabase.from("hadith_references").upsert(refs, { onConflict: "hadith_id,position", ignoreDuplicates: true });
      if (r2.error) { setBusy(false); return setMsg({ ok: false, t: `Références : ${r2.error.message}` }); }
      done += part.length;
    }
    setBusy(false);
    setMsg({ ok: true, t: `${done} hadiths importés « en attente de vérification » ✓` });
    void load();
  };

  const set = (patch: Partial<Hadith>) => cur && setCur({ ...cur, h: { ...cur.h, ...patch } });
  const probs = problems(cur);

  if (cur) {
    const p = parsed(cur);
    return (
      <div className="space-y-5">
        <PageHeader title={cur.isNew ? "Nouveau hadith" : cur.h.title || cur.h.id} back={{ label: "Tous les contenus", onClick: () => setCur(null) }}
          right={<span className={cx("chip", cur.status === "published" && "chip-on")}>{label(cur.status)}</span>} />
        <div onClickCapture={() => msg && setMsg(null)} className="space-y-4">
          <Field label="Identifiant (slug)"><input className="input" disabled={!cur.isNew} value={cur.h.id} onChange={(e) => set({ id: e.target.value.toLowerCase() })} placeholder="ex. les-actes-valent-par-les-intentions" /></Field>
          <Field label="Titre"><input className="input" value={cur.h.title} onChange={(e) => set({ title: e.target.value })} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Rapporteur"><input className="input" value={cur.h.narrator} onChange={(e) => set({ narrator: e.target.value })} /></Field>
            <Field label="Thèmes (séparés par des virgules)"><input className="input" value={cur.h.themes.join(", ")} onChange={(e) => set({ themes: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} /></Field>
          </div>
          <Field label="Phrase d'introduction"><input className="input" value={cur.h.intro} onChange={(e) => set({ intro: e.target.value })} /></Field>
          <Field label="Texte arabe (avec voyelles si possible)"><textarea dir="rtl" lang="ar" className="input arabic min-h-[7rem] text-xl" value={cur.h.arabic} onChange={(e) => set({ arabic: e.target.value })} /></Field>
          <Field label="Extrait arabe pour la carte d'accueil"><input dir="rtl" lang="ar" className="input arabic" value={cur.h.extractAr} onChange={(e) => set({ extractAr: e.target.value })} /></Field>
          <Field label="Translittération"><textarea className="input min-h-[5rem]" value={cur.h.translit} onChange={(e) => set({ translit: e.target.value })} /></Field>
          <Field label="Traduction française (sens)"><textarea className="input min-h-[6rem]" value={cur.h.french} onChange={(e) => set({ french: e.target.value })} /></Field>

          <fieldset className="card space-y-3 p-4">
            <legend className="px-1 text-sm font-semibold">Références</legend>
            {cur.h.references.map((r, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-[1fr_8rem_1fr_auto]">
                <select className="input" value={r.collection} onChange={(e) => set({ references: cur.h.references.map((x, k) => k === i ? { ...x, collection: e.target.value as any } : x) })}>
                  {COLLECTIONS.map((c) => <option key={c}>{c}</option>)}
                </select>
                <input className="input" placeholder="N°" value={r.number} onChange={(e) => set({ references: cur.h.references.map((x, k) => k === i ? { ...x, number: e.target.value } : x) })} />
                <input className="input" placeholder="Remarque (facultatif)" value={r.note ?? ""} onChange={(e) => set({ references: cur.h.references.map((x, k) => k === i ? { ...x, note: e.target.value } : x) })} />
                <button className="btn btn-ghost btn-sm" onClick={() => set({ references: cur.h.references.filter((_, k) => k !== i) })} aria-label="Retirer"><Icon name="x" className="h-4 w-4" /></button>
              </div>
            ))}
            <button className="btn btn-ghost btn-sm" onClick={() => set({ references: [...cur.h.references, { collection: "Sahih Muslim", number: "" }] })}><Icon name="plus" className="h-4 w-4" /> Ajouter une référence</button>
            <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
              <select className="input" value={cur.h.grade} onChange={(e) => set({ grade: e.target.value as any })}><option>Sahih</option><option>Hassan</option><option>Da'if</option></select>
              <input className="input" placeholder="Précision sur le degré (qui l'a authentifié…)" value={cur.h.gradeNote} onChange={(e) => set({ gradeNote: e.target.value })} />
            </div>
          </fieldset>

          <Field label="Explication (commentaire, jamais une parole du Prophète ﷺ)"><textarea className="input min-h-[7rem]" value={cur.h.explanation} onChange={(e) => set({ explanation: e.target.value })} /></Field>
          <Field label="Leçon à retenir"><textarea className="input" value={cur.h.lesson} onChange={(e) => set({ lesson: e.target.value })} /></Field>
          <Field label="Exemple concret"><textarea className="input" value={cur.h.example} onChange={(e) => set({ example: e.target.value })} /></Field>
          <Field label="Réflexion du jour"><textarea className="input" value={cur.h.reflection} onChange={(e) => set({ reflection: e.target.value })} /></Field>

          <details className="card p-4" open={cur.isNew}>
            <summary className="cursor-pointer font-semibold">Kit de questions (JSON) — sert à générer les 15 questions</summary>
            <p className="my-2 text-xs text-muted">Les mots à masquer doivent être des mots entiers de la traduction ; les segments d'ordre, des extraits exacts.</p>
            <textarea className="input min-h-[18rem] font-mono text-xs" value={cur.quizJson} onChange={(e) => setCur({ ...cur, quizJson: e.target.value })} spellCheck={false} />
          </details>
          <details className="card p-4">
            <summary className="cursor-pointer font-semibold">Questions personnalisées (JSON, facultatif)</summary>
            <p className="my-2 text-xs text-muted">Liste de {"{ position: 1-15, question: {...} }"} : remplace la question générée à cette position.</p>
            <textarea className="input min-h-[8rem] font-mono text-xs" value={cur.customJson} onChange={(e) => setCur({ ...cur, customJson: e.target.value })} spellCheck={false} />
          </details>

          <Field label="Date de publication programmée (facultatif)"><input type="date" className="input !w-auto" value={cur.publishDate} onChange={(e) => setCur({ ...cur, publishDate: e.target.value })} /></Field>

          <section className="card space-y-2 border-gold/40 p-4">
            <h2 className="font-semibold">Vérification avant publication</h2>
            {([["arabic", "J'ai vérifié le texte arabe (et ses voyelles) dans le recueil"], ["translation", "J'ai relu la traduction : elle est fidèle au sens"], ["reference", "J'ai vérifié le recueil et le numéro"], ["grade", "J'ai vérifié le degré d'authenticité"]] as const).map(([k, l]) => (
              <label key={k} className="flex items-start gap-2 text-[15px]"><input type="checkbox" className="mt-1" checked={cur.checks[k]} onChange={(e) => setCur({ ...cur, checks: { ...cur.checks, [k]: e.target.checked } })} />{l}</label>
            ))}
          </section>

          {probs.length > 0 && <ul className="rounded-xl bg-bad/10 p-3 text-sm text-bad">{probs.map((x) => <li key={x}>• {x}</li>)}</ul>}
          {!p.err && probs.length === 0 && (
            <details className="card p-4"><summary className="cursor-pointer font-semibold">Aperçu</summary><div className="mt-3"><HadithText h={p.h} /><p className="mt-3 text-sm text-muted">{buildQuestions(p.h, [p.h], "apercu").length} questions générées.</p></div></details>
          )}
          {msg && <p role="alert" className={cx("rounded-xl px-3 py-2 text-sm", msg.ok ? "bg-ok/10 text-ok" : "bg-bad/10 text-bad")}>{msg.t}</p>}
          <div className="flex flex-wrap gap-2 pb-6">
            <button className="btn btn-ghost" disabled={busy} onClick={() => save("draft")}>Enregistrer en brouillon</button>
            <button className="btn btn-soft" disabled={busy} onClick={() => save("pending")}>Envoyer en vérification</button>
            <button className="btn btn-primary" disabled={busy} onClick={() => save("published")}>Publier</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Administration" subtitle="Brouillon → en attente de vérification → publié. Rien n'est publié automatiquement." right={<button className="btn btn-primary btn-sm" onClick={() => { setCur(emptyDraft()); setMsg(null); }}><Icon name="plus" className="h-4 w-4" /> Nouveau</button>} />
      {msg && !msg.ok && <p className="text-sm text-bad">{msg.t}</p>}
      {HADITHS.some((h) => !rows.some((r) => r.h.id === h.id)) && (
        <div className="card space-y-2 p-4">
          <p className="text-sm">{HADITHS.filter((h) => !rows.some((r) => r.h.id === h.id)).length} hadiths de l'application ne sont pas encore en base. L'import les ajoute <strong>en attente de vérification</strong> (rien n'est publié), avec leur source.</p>
          <button className="btn btn-primary btn-sm" disabled={busy} onClick={importBundled}>{busy ? "Import en cours…" : "Importer les hadiths dans la base"}</button>
        </div>
      )}
      {msg && msg.ok && <p className="text-sm text-ok">{msg.t}</p>}
      {rows.length === 0 ? <p className="text-muted">Aucun hadith en base pour l'instant.</p> : (
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.h.id}>
              <button onClick={() => { setCur(r); setMsg(null); }} className="card flex w-full items-center justify-between gap-3 p-4 text-left hover:border-primary/50">
                <span className="min-w-0"><span className="block truncate font-medium">{r.h.title}</span><span className="text-xs text-muted">{r.h.references.map((x) => `${x.collection} ${x.number}`).join(" · ")}{r.publishDate && ` · programmé le ${r.publishDate}`}</span></span>
                <span className={cx("chip shrink-0", r.status === "published" && "chip-on")}>{label(r.status)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const label = (s: Status) => (s === "draft" ? "Brouillon" : s === "pending" ? "En attente de vérification" : "Publié");

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="label">{label}</label>{children}</div>;
}
function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><PageHeader title={title} /><div className="card p-6 text-[15px] text-muted">{children}</div></div>;
}
