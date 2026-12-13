import { asset } from "./utils";
import { supabase } from "./supabase";

export const notificationsSupported = () => typeof window !== "undefined" && "Notification" in window;

export async function registerSW(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    return await navigator.serviceWorker.register(asset("/sw.js"), { scope: asset("/") || "/" });
  } catch {
    return null;
  }
}

export async function askPermission(): Promise<NotificationPermission> {
  if (!notificationsSupported()) return "denied";
  return Notification.requestPermission();
}

export async function showLocal(title: string, body: string) {
  if (!notificationsSupported() || Notification.permission !== "granted") return;
  const reg = await registerSW();
  if (reg) await reg.showNotification(title, { body, icon: asset("/icon.svg"), lang: "fr" });
  else new Notification(title, { body });
}

const b64ToU8 = (s: string) => {
  const pad = "=".repeat((4 - (s.length % 4)) % 4);
  const raw = atob((s + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
};

/**
 * Abonnement Web Push (nécessite NEXT_PUBLIC_VAPID_PUBLIC_KEY + Supabase).
 * ⚠ L'envoi effectif des notifications push par un serveur n'est PAS inclus : voir README.
 */
export async function subscribePush(userId: string, reminderTime: string): Promise<string | null> {
  const vapid = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  if (!vapid || !supabase) return "Web Push non configuré (clé VAPID ou Supabase absente).";
  const reg = await registerSW();
  if (!reg || !("pushManager" in reg)) return "Ce navigateur ne gère pas le Web Push.";
  const sub =
    (await reg.pushManager.getSubscription()) ??
    (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(vapid) }));
  const j = sub.toJSON();
  const { error } = await supabase.from("push_subscriptions").upsert(
    {
      user_id: userId,
      endpoint: sub.endpoint,
      p256dh: j.keys?.p256dh,
      auth: j.keys?.auth,
      reminder_time: reminderTime,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    { onConflict: "endpoint" },
  );
  return error ? error.message : null;
}
