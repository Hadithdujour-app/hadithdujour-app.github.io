"use client";
import { useEffect, useState } from "react";
import { registerSW } from "@/lib/notify";
import { asset } from "@/lib/utils";
import { useNour } from "@/lib/store";
import { Icon } from "./Icon";

const ROUTES = ["", "hadith/", "questions/", "revisions/", "salle/", "bibliotheque/", "favoris/", "evolution/", "profil/", "a-propos/", "ressources/", "bases/", "erudition/", "erudition/coran/", "connexion/"];

/** Enregistre le service worker et télécharge discrètement toutes les pages pour un usage hors ligne. */
export function OfflineSupport() {
  const { retrySave } = useNour();
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => { setOnline(true); retrySave(); };
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, [retrySave]);

  useEffect(() => {
    if (!navigator.onLine) return;
    let cancelled = false;
    (async () => {
      const reg = await registerSW();
      if (!reg || localStorage.getItem("nour:warm:v1")) return;
      await navigator.serviceWorker.ready;
      const idle = (window as any).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 3000));
      idle(async () => {
        try {
          const urls = new Set<string>();
          for (const r of ROUTES) {
            const page = asset("/" + r);
            urls.add(page);
            const html = await (await fetch(page)).text();
            for (const m of html.matchAll(/(?:src|href)="([^"]*\/_next\/static\/[^"]+)"/g)) urls.add(m[1]);
            for (const m of html.matchAll(/(\/[^"\\]*\/_next\/static\/[^"\\ ]+\.(?:js|css|woff2))/g)) urls.add(m[1]);
          }
          if (cancelled) return;
          reg.active?.postMessage({ type: "WARM", urls: Array.from(urls) });
          localStorage.setItem("nour:warm:v1", "1");
        } catch {}
      });
    })();
    return () => { cancelled = true; };
  }, []);

  if (online) return null;
  return (
    <div role="status" className="mb-5 flex items-start gap-3 rounded-2xl border border-line bg-soft px-4 py-3 text-sm">
      <Icon name="cloud" className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
      <p>Tu es hors ligne. Tout continue de fonctionner : tes progrès sont enregistrés sur l'appareil et seront synchronisés au retour du réseau.</p>
    </div>
  );
}
