/** Jours au format local YYYY-MM-DD (le « jour » de l'utilisateur, pas celui du serveur). */
export function toDay(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}
export const today = () => toDay();
export function parseDay(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}
export function addDays(day: string, n: number): string {
  const d = parseDay(day);
  d.setDate(d.getDate() + n);
  return toDay(d);
}
export function diffDays(a: string, b: string): number {
  return Math.round((parseDay(a).getTime() - parseDay(b).getTime()) / 86400000);
}
/** Index de jour stable (nombre de jours depuis 1970, en heure locale). */
export function dayIndex(day: string = today()): number {
  const [y, m, d] = day.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}
export function frenchDate(day: string = today()): string {
  return parseDay(day).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
export function shortDate(day: string): string {
  return parseDay(day).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}
