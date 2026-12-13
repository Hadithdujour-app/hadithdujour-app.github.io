import type { DailyItem } from "@/lib/types";

/**
 * Rappels complémentaires (secondaires par rapport au hadith du jour).
 * Versets : texte arabe du Coran + traduction INDICATIVE du sens.
 * Invocations : Coran, ou hadith référencé.
 * Bonnes actions : suggestions pratiques, qui ne sont PAS présentées comme une parole du Prophète ﷺ.
 * À relire/valider avant diffusion (voir docs/CONTENU.md).
 */
export const DAILY_ITEMS: DailyItem[] = [
  // ── Versets
  {
    id: "v-94-5-6",
    kind: "verse",
    title: "Avec la difficulté vient la facilité",
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    french: "Avec la difficulté, il y a certes une facilité. Avec la difficulté, il y a certes une facilité.",
    source: "Coran 94:5-6",
  },
  {
    id: "v-13-28",
    kind: "verse",
    title: "Les cœurs s'apaisent par le rappel d'Allah",
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    french: "N'est-ce pas par l'évocation d'Allah que les cœurs se tranquillisent ?",
    source: "Coran 13:28",
  },
  {
    id: "v-2-152",
    kind: "verse",
    title: "Souvenez-vous de Moi",
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
    french: "Souvenez-vous de Moi, Je Me souviendrai de vous. Remerciez-Moi et ne soyez pas ingrats.",
    source: "Coran 2:152",
  },
  {
    id: "v-14-7",
    kind: "verse",
    title: "La gratitude",
    arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
    french: "Si vous êtes reconnaissants, très certainement J'augmenterai pour vous (Mes bienfaits).",
    source: "Coran 14:7",
  },
  {
    id: "v-39-10",
    kind: "verse",
    title: "La récompense de la patience",
    arabic: "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ",
    french: "Les patients recevront leur pleine récompense, sans compter.",
    source: "Coran 39:10",
  },
  {
    id: "v-2-286",
    kind: "verse",
    title: "Selon la capacité de chacun",
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    french: "Allah n'impose à aucune âme une charge supérieure à sa capacité.",
    source: "Coran 2:286",
  },
  // ── Invocations
  {
    id: "d-20-114",
    kind: "dua",
    title: "Pour grandir en savoir",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    french: "Seigneur, augmente mon savoir.",
    source: "Coran 20:114",
  },
  {
    id: "d-2-201",
    kind: "dua",
    title: "Le bien ici-bas et dans l'au-delà",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    french:
      "Notre Seigneur, accorde-nous une belle part dans ce monde et une belle part dans l'au-delà, et protège-nous du châtiment du Feu.",
    source: "Coran 2:201",
  },
  {
    id: "d-9-129",
    kind: "dua",
    title: "Se confier à Allah",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    french:
      "Allah me suffit : il n'y a de divinité que Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense.",
    source: "Coran 9:129",
  },
  {
    id: "d-2-286",
    kind: "dua",
    title: "Pardon pour l'oubli et l'erreur",
    arabic: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا",
    french: "Notre Seigneur, ne nous châtie pas si nous oublions ou si nous nous trompons.",
    source: "Coran 2:286",
  },
  // ── Bonnes actions (suggestions pratiques — pas des paroles prophétiques)
  {
    id: "a-smile",
    kind: "action",
    title: "Offrir un salut sincère",
    french:
      "Salue chaque personne que tu croises aujourd'hui avec un sourire et un « salām » sincère, y compris celles que tu ne connais pas.",
    note: "Suggestion pratique, inspirée de l'esprit du hadith du sourire.",
  },
  {
    id: "a-call",
    kind: "action",
    title: "Prendre des nouvelles",
    french: "Appelle ou écris à un parent, un ami ou un voisin dont tu n'as pas pris des nouvelles depuis longtemps.",
    note: "Suggestion pratique.",
  },
  {
    id: "a-gift",
    kind: "action",
    title: "Une petite aumône",
    french: "Donne quelque chose, même petit, à quelqu'un qui en a besoin : de l'argent, du temps, une aide.",
    note: "Suggestion pratique.",
  },
  {
    id: "a-thanks",
    kind: "action",
    title: "Dire merci",
    french: "Remercie aujourd'hui trois personnes qui te rendent service, et remercie Allah pour elles.",
    note: "Suggestion pratique.",
  },
  // ── Enseignements vérifiés
  {
    id: "t-fraternity",
    kind: "teaching",
    title: "Les croyants sont frères",
    arabic: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ",
    french: "Les croyants ne sont que des frères : réconciliez donc vos deux frères.",
    source: "Coran 49:10",
  },
  {
    id: "t-pillars",
    kind: "teaching",
    title: "Les cinq piliers de l'islam",
    french:
      "L'islam est bâti sur cinq piliers : témoigner qu'il n'y a de divinité qu'Allah et que Muhammad est Son Messager, accomplir la prière, s'acquitter de la zakat, faire le pèlerinage à la Maison et jeûner le Ramadan.",
    source: "Rapporté par al-Bukhari (8) et Muslim (16) — résumé du sens",
    note: "Enseignement résumé : se référer au texte complet.",
  },
];

export function dailyFor(kind: DailyItem["kind"], dayIndex: number): DailyItem {
  const list = DAILY_ITEMS.filter((i) => i.kind === kind);
  return list[((dayIndex % list.length) + list.length) % list.length];
}
