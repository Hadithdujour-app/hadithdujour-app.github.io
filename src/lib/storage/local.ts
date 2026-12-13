import { emptyUserData, type UserData, DEFAULT_SETTINGS } from "../types";

const key = (uid: string) => `nour:v1:${uid}`;

export function loadLocal(uid: string): UserData {
  if (typeof window === "undefined") return emptyUserData();
  try {
    const raw = window.localStorage.getItem(key(uid));
    if (!raw) return emptyUserData();
    const d = JSON.parse(raw) as Partial<UserData>;
    const base = emptyUserData();
    return {
      settings: { ...DEFAULT_SETTINGS, ...(d.settings ?? {}) },
      progress: d.progress ?? base.progress,
      results: d.results ?? base.results,
      favorites: d.favorites ?? base.favorites,
      activity: d.activity ?? base.activity,
    };
  } catch {
    return emptyUserData();
  }
}

export function saveLocal(uid: string, data: UserData) {
  try {
    window.localStorage.setItem(key(uid), JSON.stringify(data));
  } catch {
    /* quota ou navigation privée : on ignore, la sauvegarde distante reste la référence */
  }
}

export function clearLocal(uid: string) {
  try {
    window.localStorage.removeItem(key(uid));
  } catch {}
}
