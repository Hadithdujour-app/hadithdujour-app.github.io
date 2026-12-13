/** Lecture audio via la synthèse vocale du navigateur (aucun service externe). */
export function ttsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const base = lang.split("-")[0];
  return voices.find((v) => v.lang === lang) ?? voices.find((v) => v.lang.toLowerCase().startsWith(base));
}

/** Renvoie false si aucune voix n'est disponible pour la langue (par ex. arabe sur certains appareils). */
export function speak(text: string, lang: "ar-SA" | "fr-FR", onEnd?: () => void, rate = 0.85): boolean {
  if (!ttsSupported()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/ /g, " "));
  u.lang = lang;
  u.rate = rate;
  const v = pickVoice(lang);
  if (v) u.voice = v;
  else if (synth.getVoices().length > 0) return false; // voix chargées mais aucune pour cette langue
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  synth.speak(u);
  return true;
}
export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel();
}
