import type { Reference } from "./types";

const SLUG: Record<string, string> = {
  "Sahih Al-Bukhari": "bukhari",
  "Sahih Muslim": "muslim",
  "Sunan Abu Dawud": "abudawud",
  "Jami' At-Tirmidhi": "tirmidhi",
  "Sunan An-Nasa'i": "nasai",
  "Sunan Ibn Majah": "ibnmajah",
};

/** Lien de vérification vers sunnah.com (uniquement pour un numéro simple, sinon pas de lien). */
export function sourceUrl(r: Reference): string | null {
  const slug = SLUG[r.collection];
  const n = r.number.trim();
  return slug && /^\d+$/.test(n) ? `https://sunnah.com/${slug}:${n}` : null;
}
