"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { DailyItem, Favorite, Hadith, HadithProgress, QuizResult, ReviewLog, Settings, UserData } from "./types";
import { emptyUserData } from "./types";
import { hasSupabase, supabase } from "./supabase";
import { clearLocal, loadLocal, saveLocal } from "./storage/local";
import { loadRemote, saveRemote } from "./storage/remote";
import { applyReview, newProgress } from "./srs";
import { addDays, today as todayFn } from "./dates";
import { hadithOfDay, loadContent } from "./content";
import { HADITHS } from "@/content/hadiths";
import { DAILY_ITEMS } from "@/content/daily";
import { computeStreak, dueList, summary } from "./stats";

export type SaveStatus = "idle" | "saving" | "saved" | "error";
export interface AuthUser {
  id: string;
  email: string;
}

interface Store {
  ready: boolean;
  /** « cloud » : données dans Supabase · « local » : sur cet appareil uniquement */
  mode: "cloud" | "local";
  supabaseConfigured: boolean;
  user: AuthUser | null;
  isAdmin: boolean;
  contentSource: "bundled" | "database";
  hadiths: Hadith[];
  daily: DailyItem[];
  data: UserData;
  day: string;
  saveStatus: SaveStatus;
  todayHadith: Hadith | null;
  streak: number;
  due: HadithProgress[];
  stats: ReturnType<typeof summary>;
  getHadith: (id: string) => Hadith | undefined;
  discover: (id: string) => void;
  setLearned: (id: string, v: boolean) => void;
  toggleFavorite: (type: Favorite["itemType"], id: string) => void;
  isFavorite: (type: Favorite["itemType"], id: string) => boolean;
  recordQuiz: (r: Omit<QuizResult, "id" | "date" | "at">) => QuizResult;
  recordReview: (hadithId: string, log: Omit<ReviewLog, "date" | "at">) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  startChallenge: () => void;
  resetChallenge: () => void;
  replaceData: (d: UserData) => void;
  wipeData: () => void;
  signUp: (email: string, password: string, name: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<string | null>;
  retrySave: () => void;
}

const Ctx = createContext<Store | null>(null);
export const useNour = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useNour hors du provider");
  return c;
};

const uuid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 3) | 8).toString(16);
      });

export function NourProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(!hasSupabase);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [dataReady, setDataReady] = useState(false);
  const [data, setData] = useState<UserData>(emptyUserData);
  const [content, setContent] = useState<{ hadiths: Hadith[]; daily: DailyItem[]; source: "bundled" | "database" }>({
    hadiths: HADITHS,
    daily: DAILY_ITEMS,
    source: "bundled",
  });
  const [day, setDay] = useState(todayFn());
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  const dataRef = useRef(data);
  dataRef.current = data;
  const lastSaved = useRef<UserData>(emptyUserData());
  const dirty = useRef(false);
  const saving = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const uid = user?.id ?? "local";
  const mode: "cloud" | "local" = user && supabase ? "cloud" : "local";

  // Date du jour : se met à jour si l'application reste ouverte à minuit.
  useEffect(() => {
    const tick = () => setDay(todayFn());
    const i = setInterval(tick, 60_000);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("focus", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      clearInterval(i);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("focus", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, []);

  // Contenu religieux (base de données ou contenu embarqué)
  useEffect(() => {
    loadContent().then(setContent);
  }, []);

  // Authentification
  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.auth.getSession().then(({ data: s }) => {
      if (!alive) return;
      const u = s.session?.user;
      setUser(u ? { id: u.id, email: u.email ?? "" } : null);
      setAuthReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      const u = session?.user;
      setUser((prev) => (u ? (prev?.id === u.id ? prev : { id: u.id, email: u.email ?? "" }) : null));
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Chargement des données à chaque changement d'utilisateur
  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;
    setDataReady(false);
    (async () => {
      let d: UserData;
      if (user && supabase) {
        try {
          d = await loadRemote(supabase, user.id);
          // Première connexion : on rattache les données locales d'un usage « invité » au compte.
          const guest = loadLocal("local");
          if (Object.keys(d.progress).length === 0 && Object.keys(guest.progress).length > 0) {
            lastSaved.current = emptyUserData();
            d = guest;
            dirty.current = true;
            clearLocal("local");
          } else {
            lastSaved.current = structuredClone(d);
          }
          const prof = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
          setIsAdmin(prof.data?.role === "admin");
        } catch (e) {
          console.error("[NOUR] chargement distant impossible, copie locale utilisée", e);
          d = loadLocal(user.id);
          lastSaved.current = structuredClone(d);
          setSaveStatus("error");
        }
      } else {
        d = loadLocal("local");
        lastSaved.current = structuredClone(d);
        setIsAdmin(false);
      }
      if (cancelled) return;
      setData(d);
      setDataReady(true);
      if (dirty.current) scheduleSave(0);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.id]);

  const flush = useCallback(async () => {
    if (saving.current) return;
    saving.current = true;
    try {
      while (dirty.current) {
        dirty.current = false;
        const snapshot = structuredClone(dataRef.current);
        if (supabase && user) {
          setSaveStatus("saving");
          try {
            await saveRemote(supabase, user.id, snapshot, lastSaved.current);
            lastSaved.current = snapshot;
            setSaveStatus("saved");
          } catch (e) {
            console.error("[NOUR] sauvegarde distante échouée", e);
            dirty.current = true;
            setSaveStatus("error");
            scheduleSave(8000); // nouvelle tentative automatique
            break;
          }
        } else {
          setSaveStatus("saved");
        }
      }
    } finally {
      saving.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  function scheduleSave(delay = 600) {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), delay);
  }

  // À chaque modification : copie locale immédiate + sauvegarde distante différée
  const first = useRef(true);
  useEffect(() => {
    if (!dataReady) return;
    if (first.current) {
      first.current = false;
      return;
    }
    saveLocal(uid, data);
    dirty.current = true;
    if (supabase && user) {
      setSaveStatus("saving");
      scheduleSave();
    } else setSaveStatus("saved");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  // Dernière chance avant fermeture de l'onglet
  useEffect(() => {
    const h = () => {
      if (dirty.current) void flush();
    };
    window.addEventListener("pagehide", h);
    document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && h());
    return () => window.removeEventListener("pagehide", h);
  }, [flush]);

  // Thème
  useEffect(() => {
    const t = data.settings.theme;
    try { localStorage.setItem("nour:theme", t); } catch {}
    const apply = () => {
      const dark = t === "dark" || (t === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [data.settings.theme]);

  // ───────── actions ─────────
  const update = useCallback((fn: (d: UserData) => UserData) => setData((d) => fn(d)), []);
  const bump = (d: UserData, dayStr: string): UserData => ({
    ...d,
    activity: { ...d.activity, [dayStr]: (d.activity[dayStr] ?? 0) + 1 },
  });

  const getHadith = useCallback((id: string) => content.hadiths.find((h) => h.id === id), [content.hadiths]);

  const discover = useCallback(
    (id: string) =>
      update((d) => {
        if (d.progress[id]) return d;
        const nd = bump(d, todayFn());
        nd.progress = { ...d.progress, [id]: newProgress(id, todayFn()) };
        return nd;
      }),
    [update],
  );

  const setLearned = useCallback(
    (id: string, v: boolean) =>
      update((d) => {
        const p = d.progress[id] ?? newProgress(id, todayFn());
        return { ...d, progress: { ...d.progress, [id]: { ...p, learned: v } } };
      }),
    [update],
  );

  const toggleFavorite = useCallback(
    (type: Favorite["itemType"], id: string) =>
      update((d) => {
        const exists = d.favorites.some((f) => f.itemType === type && f.itemId === id);
        return {
          ...d,
          favorites: exists
            ? d.favorites.filter((f) => !(f.itemType === type && f.itemId === id))
            : [...d.favorites, { itemType: type, itemId: id, createdAt: new Date().toISOString() }],
        };
      }),
    [update],
  );
  const isFavorite = useCallback(
    (type: Favorite["itemType"], id: string) => data.favorites.some((f) => f.itemType === type && f.itemId === id),
    [data.favorites],
  );

  const recordQuiz = useCallback(
    (r: Omit<QuizResult, "id" | "date" | "at">) => {
      const full: QuizResult = { ...r, id: uuid(), date: todayFn(), at: new Date().toISOString() };
      update((d) => {
        let nd = bump({ ...d, results: [...d.results, full] }, full.date);
        if (r.kind === "daily" && r.hadithId) {
          const p = d.progress[r.hadithId] ?? newProgress(r.hadithId, full.date);
          nd = {
            ...nd,
            progress: {
              ...nd.progress,
              [r.hadithId]: { ...p, attempts: [...p.attempts, { date: full.date, correct: r.correct, total: r.total }] },
            },
          };
        }
        return nd;
      });
      return full;
    },
    [update],
  );

  const recordReview = useCallback(
    (hadithId: string, l: Omit<ReviewLog, "date" | "at">) =>
      update((d) => {
        const date = todayFn();
        const base = d.progress[hadithId] ?? newProgress(hadithId, date);
        const next = applyReview(base, { ...l, date, at: new Date().toISOString() });
        return bump({ ...d, progress: { ...d.progress, [hadithId]: next } }, date);
      }),
    [update],
  );

  const updateSettings = useCallback(
    (patch: Partial<Settings>) => update((d) => ({ ...d, settings: { ...d.settings, ...patch } })),
    [update],
  );
  const startChallenge = useCallback(() => updateSettings({ challengeStart: todayFn() }), [updateSettings]);
  const resetChallenge = useCallback(() => updateSettings({ challengeStart: null }), [updateSettings]);
  const replaceData = useCallback((d: UserData) => setData(d), []);
  const wipeData = useCallback(() => {
    const fresh = emptyUserData();
    fresh.settings = { ...data.settings };
    setData(fresh);
  }, [data.settings]);

  // ───────── auth ─────────
  const signUp = useCallback(async (email: string, password: string, name: string) => {
    if (!supabase) return "Supabase n'est pas configuré.";
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name }, emailRedirectTo: window.location.origin + (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" },
    });
    return error ? error.message : null;
  }, []);
  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return "Supabase n'est pas configuré.";
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  }, []);
  const signOut = useCallback(async () => {
    if (dirty.current) await flush();
    await supabase?.auth.signOut();
    setUser(null);
  }, [flush]);
  const resetPassword = useCallback(async (email: string) => {
    if (!supabase) return "Supabase n'est pas configuré.";
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/profil/",
    });
    return error ? error.message : null;
  }, []);
  const retrySave = useCallback(() => {
    dirty.current = true;
    scheduleSave(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flush]);

  const value = useMemo<Store>(
    () => ({
      ready: authReady && dataReady,
      mode,
      supabaseConfigured: hasSupabase,
      user,
      isAdmin,
      contentSource: content.source,
      hadiths: content.hadiths,
      daily: content.daily,
      data,
      day,
      saveStatus,
      todayHadith: hadithOfDay(content.hadiths, day),
      streak: computeStreak(data.activity, day),
      due: dueList(data.progress, day),
      stats: summary(data, day),
      getHadith,
      discover,
      setLearned,
      toggleFavorite,
      isFavorite,
      recordQuiz,
      recordReview,
      updateSettings,
      startChallenge,
      resetChallenge,
      replaceData,
      wipeData,
      signUp,
      signIn,
      signOut,
      resetPassword,
      retrySave,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [authReady, dataReady, mode, user, isAdmin, content, data, day, saveStatus, getHadith, isFavorite],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export { addDays };
