"use client";

import { ExerciseModeSwitch } from "@/components/ExerciseMode";
import { useState } from "react";
import Link from "next/link";
import { useNour } from "@/lib/store";
import { PageHeader } from "@/components/ui";
import { askPermission, notificationsSupported, showLocal, subscribePush } from "@/lib/notify";
import { Icon } from "@/components/Icon";
import { cx } from "@/lib/utils";

export default function Profil() {
  const { data, updateSettings, user, supabaseConfigured, signOut, mode, wipeData, stats } = useNour();
  const s = data.settings;
  const [perm, setPerm] = useState<NotificationPermission | "unsupported">(notificationsSupported() ? Notification.permission : "unsupported");
  const [note, setNote] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);

  const enable = async () => {
    const p = await askPermission();
    setPerm(p);
    if (p === "granted") {
      await showLocal("Hadith du jour", "Les rappels sont activés. Qu'Allah facilite ton apprentissage.");
      if (user && process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) {
        const err = await subscribePush(user.id, s.reminderTime);
        setNote(err ? `Rappels locaux activés. Web Push : ${err}` : "Rappels locaux et abonnement Web Push enregistrés.");
      } else setNote("Rappels activés : ils s'affichent à l'heure choisie tant que Hadith du jour est ouvert (onglet ou application installée).");
    }
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), ...data }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `nour-mes-donnees-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Mon profil" subtitle="Tes préférences. Tout est enregistré automatiquement." />

      <Card title="Compte" icon="user">
        {user ? (
          <div className="space-y-2">
            <p className="text-[15px]">Connecté : <strong>{user.email}</strong></p>
            <p className="text-sm text-ok">Tes données sont sauvegardées dans ta base de données et synchronisées entre tes appareils.</p>
            <button className="btn btn-ghost btn-sm" onClick={() => void signOut()}>Me déconnecter</button>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted">
              {supabaseConfigured ? "Tu utilises Hadith du jour sans compte : tes données restent sur cet appareil." : "Mode local : la base de données n'est pas connectée sur ce déploiement."}
            </p>
            {supabaseConfigured && <Link href="/connexion" className="btn btn-primary btn-sm">Créer un compte / me connecter</Link>}
          </div>
        )}
        <div className="mt-4">
          <label className="label" htmlFor="name">Prénom</label>
          <input id="name" className="input" value={s.displayName} onChange={(e) => updateSettings({ displayName: e.target.value })} placeholder="Comment t'appeler ?" autoComplete="given-name" />
        </div>
      </Card>

      <Card title="Rappels" icon="bell">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="time">Heure du rappel quotidien</label>
            <input id="time" type="time" className="input !w-auto" value={s.reminderTime} onChange={(e) => updateSettings({ reminderTime: e.target.value })} />
          </div>
          <Toggle label="Nouveau hadith disponible" v={s.remindDaily} on={(v) => updateSettings({ remindDaily: v })} />
          <Toggle label="Révisions en attente" v={s.remindReviews} on={(v) => updateSettings({ remindReviews: v })} />
          <Toggle label="Messages d'encouragement (séries de jours)" v={s.remindEncourage} on={(v) => updateSettings({ remindEncourage: v })} />
          {perm === "unsupported" ? (
            <p className="text-sm text-muted">Les notifications ne sont pas disponibles sur ce navigateur.</p>
          ) : perm === "granted" ? (
            <p className="text-sm text-ok">Notifications autorisées ✓</p>
          ) : perm === "denied" ? (
            <p className="text-sm text-bad">Notifications bloquées : autorise-les dans les réglages de ton navigateur.</p>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={enable}>Autoriser les notifications</button>
          )}
          {note && <p className="text-sm text-muted">{note}</p>}
          <p className="text-xs text-muted">
            Les messages sont toujours bienveillants : jamais de reproche si tu manques une journée. Rappel : sans serveur Web Push, les notifications
            n'apparaissent que lorsque Hadith du jour est ouvert (voir le README).
          </p>
        </div>
      </Card>

      <Card title="Objectif et affichage" icon="target">
        <div className="space-y-5">
          <div>
            <label className="label" htmlFor="goal">Objectif quotidien : {s.dailyGoal} activité{s.dailyGoal > 1 ? "s" : ""} par jour</label>
            <input id="goal" type="range" min={1} max={5} value={s.dailyGoal} onChange={(e) => updateSettings({ dailyGoal: +e.target.value })} className="w-full accent-[rgb(var(--primary))]" />
            <p className="text-xs text-muted">Une activité = découvrir un hadith, terminer un quiz, réviser un hadith, jouer une partie.</p>
          </div>
          <div>
            <p className="label">Thème</p>
            <div className="flex gap-2">
              {([["auto", "Automatique"], ["light", "Clair"], ["dark", "Sombre"]] as const).map(([v, l]) => (
                <button key={v} onClick={() => updateSettings({ theme: v })} className={cx("chip !text-sm", s.theme === v && "chip-on")} aria-pressed={s.theme === v}>
                  {v === "dark" && <Icon name="moon" className="h-3.5 w-3.5" />} {l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="size">Taille du texte arabe</label>
            <input id="size" type="range" min={0.8} max={1.6} step={0.1} value={s.arabicSize} onChange={(e) => updateSettings({ arabicSize: +e.target.value })} className="w-full accent-[rgb(var(--primary))]" />
            <p lang="ar" dir="rtl" className="arabic text-center text-primary" style={{ fontSize: `${1.6 * s.arabicSize}rem` }}>إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ</p>
          </div>
          <ExerciseModeSwitch />
          <Toggle label="Afficher la translittération" v={s.showTranslit} on={(v) => updateSettings({ showTranslit: v })} />
        </div>
      </Card>

      <Card title="Mes données" icon="shield">
        <p className="mb-3 text-sm text-muted">
          {stats.discovered} hadith(s) · {stats.questions} question(s) répondues. {mode === "cloud" ? "Stockées dans ta base de données, visibles de toi seul." : "Stockées dans ce navigateur."}
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-ghost btn-sm" onClick={exportData}><Icon name="download" className="h-4 w-4" /> Exporter mes données (JSON)</button>
          {!confirm ? (
            <button className="btn btn-ghost btn-sm text-bad" onClick={() => setConfirm(true)}>Effacer ma progression</button>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-bad/40 px-3 py-1 text-sm">
              Sûr ? Cela efface hadiths, résultats et favoris.
              <button className="font-semibold text-bad" onClick={() => { wipeData(); setConfirm(false); }}>Oui, effacer</button>
              <button className="text-muted" onClick={() => setConfirm(false)}>Annuler</button>
            </span>
          )}
        </div>
      </Card>
    </div>
  );
}

function Card({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <section className="card p-5">
      <h2 className="mb-4 flex items-center gap-2 font-display text-xl"><Icon name={icon} className="h-5 w-5 text-primary" /> {title}</h2>
      {children}
    </section>
  );
}
function Toggle({ label, v, on }: { label: string; v: boolean; on: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 text-[15px]">
      <span>{label}</span>
      <button type="button" role="switch" aria-checked={v} onClick={() => on(!v)} className={cx("relative h-7 w-12 shrink-0 rounded-full transition", v ? "bg-primary" : "bg-line")}>
        <span className={cx("absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all", v ? "left-[1.4rem]" : "left-0.5")} />
      </button>
    </label>
  );
}
