/**
 * Quiz « Bases de l'islam » — trois niveaux.
 * Chaque question a été confirmée dans une source de référence : le Coran (quran.com) ou un hadith
 * de l'Encyclopédie du Hadith (hadeethenc.com), indiqué dans `src`. Les questions non confirmées ont été retirées.
 * Formulation des questions et des réponses fausses : rédigée par l'équipe Hadith du jour (relecture par une personne de science recommandée).
 */
export type Level = 1 | 2 | 3;
export interface BasicQ {
  id: string;
  level: Level;
  cat: string;
  q: string;
  correct: string;
  wrong: [string, string, string];
  why: string;
  src?: string;
}

export const LEVELS: Array<{ level: Level; name: string; desc: string }> = [
  { level: 1, name: "Débutant", desc: "Les bases que tout le monde devrait connaître." },
  { level: 2, name: "Intermédiaire", desc: "La foi, le Coran, la Sīra et le Paradis." },
  { level: 3, name: "Avancé", desc: "Pour aller plus loin : sources, histoire et détails." },
];

type T = [Level, string, string, string, [string, string, string], string, string];
const RAW: T[] = [
  [1, "Piliers", "Combien y a-t-il de piliers de l'islam ?", "Cinq", ["Trois", "Quatre", "Six"], "« L'Islam a été bâti sur cinq piliers » : le témoignage de foi, la prière, l'aumône légale, le pèlerinage et le jeûne de Ramadan.", "Bukhari et Muslim, hadith d'Ibn ʿUmar (HadeethEnc n° 66512)"],
  [1, "Piliers", "Dans le hadith des cinq piliers, quel est le premier pilier cité ?", "L'attestation qu'il n'y a de divinité qu'Allah et que Muḥammad est Son serviteur et messager", ["La prière", "L'aumône légale", "Le jeûne"], "C'est la shahāda, citée en premier.", "Bukhari et Muslim, hadith d'Ibn ʿUmar (HadeethEnc n° 66512)"],
  [1, "Piliers", "Comment s'appelle l'aumône obligatoire, troisième pilier ?", "La zakāt", ["Le ḥajj", "Le wuḍūʾ", "Le takbīr"], "Le Coran associe souvent la prière et la zakāt : « Accomplissez la prière et acquittez la zakāt ».", "Coran 2:43"],
  [1, "Piliers", "Quel mois est celui du jeûne obligatoire ?", "Ramadan", ["Rajab", "Chaʿbān", "Muḥarram"], "« Le mois de Ramadan, celui au cours duquel le Coran a été descendu… »", "Coran 2:185"],
  [1, "Piliers", "À quoi le Coran oblige-t-il les gens envers la Maison sacrée, s'ils en ont la capacité ?", "Au pèlerinage (ḥajj)", ["Au jeûne", "À la zakāt", "À la ʿumra seulement"], "« Pour Allah, les gens ont l'obligation d'effectuer le pèlerinage à la Maison, pour qui en a les moyens. »", "Coran 3:97"],
  [1, "Prière", "Combien de prières par jour et par nuit sont obligatoires ?", "Cinq", ["Trois", "Quatre", "Sept"], "Le Prophète ﷺ a répondu à l'homme du Najd : « Cinq prières de jour et de nuit. »", "Bukhari et Muslim, hadith de Ṭalḥa (HadeethEnc n° 3700)"],
  [1, "Prière", "Vers quoi le Coran ordonne-t-il de se tourner pour prier ?", "La Mosquée sacrée (al-Masjid al-Ḥarām)", ["Médine", "Jérusalem", "L'est"], "« Tourne ton visage vers la Mosquée sacrée. » C'est la qibla.", "Coran 2:144"],
  [1, "Prière", "Le Coran ordonne de s'empresser vers le rappel d'Allah quand on appelle à quelle prière ?", "La prière du vendredi", ["La prière de l'aube", "La prière de la fête", "La prière de la nuit"], "« Ô vous qui croyez ! Quand on appelle à la prière du jour du vendredi, empressez-vous vers le rappel d'Allah… »", "Coran 62:9"],
  [1, "Coran", "Combien de sourates compte le Coran ?", "114", ["99", "100", "120"], "Le Coran compte 114 sourates.", "quran.com"],
  [1, "Coran", "Combien de versets compte la sourate al-Fātiḥa ?", "Sept", ["Cinq", "Dix", "Trois"], "La sourate 1 compte 7 versets.", "quran.com (sourate 1)"],
  [1, "Coran", "Quelle sourate commence par « Dis : Il est Allah, Unique » ?", "Al-Ikhlāṣ", ["Al-Fātiḥa", "An-Nās", "Al-Kawthar"], "C'est la sourate 112.", "Coran 112:1"],
  [1, "Coran", "Quelle sourate commence par « Dis : Je cherche protection auprès du Seigneur des hommes » ?", "An-Nās", ["Al-Falaq", "Al-Ikhlāṣ", "Al-Fātiḥa"], "C'est la sourate 114, la dernière du Coran.", "Coran 114:1"],
  [1, "Coran", "Quelle est la formule d'ouverture que l'on retrouve au début des sourates ?", "« Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux »", ["« Louange à Allah »", "« Allah est le plus grand »", "« Dis : Il est Allah »"], "C'est la basmala.", "Coran 1:1"],
  [1, "Prophètes", "Selon le Coran, quel est le « sceau des prophètes » ?", "Muḥammad ﷺ", ["ʿĪsā", "Mūsā", "Ibrāhīm"], "« Muḥammad n'est le père d'aucun de vos hommes, mais le Messager d'Allah et le sceau des prophètes. »", "Coran 33:40"],
  [1, "Prophètes", "Qui fut créé comme premier homme, avant ses enfants ?", "Adam", ["Nūḥ", "Ibrāhīm", "Idrīs"], "Le Coran raconte la création d'Adam et son repentir (2:30-37).", "Coran 2:30-37"],
  [1, "Prophètes", "Quel ange le Coran cite-t-il comme celui qui a fait descendre le Coran sur le cœur du Prophète ﷺ ?", "Jibrīl", ["Mikāʾīl", "Isrāfīl", "Mālik"], "« Qui est ennemi de Jibrīl… c'est lui qui l'a fait descendre sur ton cœur. »", "Coran 2:97"],
  [1, "Prophètes", "Quel prophète fut avalé par un grand poisson ?", "Yūnus", ["Ayyūb", "Yūsuf", "Hūd"], "« Le poisson l'avala alors qu'il méritait le blâme. »", "Coran 37:139-142 ; 21:87"],
  [1, "Prophètes", "Quels prophètes élevaient les fondations de la Maison sacrée ?", "Ibrāhīm et Ismāʿīl", ["Nūḥ et Hūd", "Mūsā et Hārūn", "Yūsuf et Yaʿqūb"], "« Et lorsqu'Ibrāhīm élevait les assises de la Maison, avec Ismāʿīl… »", "Coran 2:127"],
  [1, "Prophètes", "Quelle sourate du Coran porte le nom de la mère de ʿĪsā ?", "Maryam", ["Āl ʿImrān", "Al-Māʾida", "Yūsuf"], "La sourate 19 s'ouvre sur l'évocation de Maryam.", "Coran 19:16"],
  [1, "Quotidien", "Quelle salutation Allah a-t-Il enseignée à Adam ?", "As-salāmu ʿalaykum (que la paix soit sur vous)", ["Bonne journée", "Allāhu akbar", "Al-ḥamdu lillāh"], "Allah dit à Adam de saluer les anges : « Ce sera ta salutation et celle de ta descendance. »", "Bukhari et Muslim, hadith d'Abū Hurayra (HadeethEnc n° 3556)"],
  [1, "Histoire", "Quel compagnon reçut l'ordre de dire l'adhān deux fois et l'iqāma une fois ?", "Bilāl", ["ʿUmar", "Abū Bakr", "ʿAlī"], "Anas rapporte qu'on ordonna à Bilāl de répéter l'adhān et de dire une seule fois l'iqāma.", "Bukhari et Muslim, hadith d'Anas (HadeethEnc n° 3307)"],
  [2, "Foi", "Combien y a-t-il d'articles de la foi (īmān) dans le hadith de Jibrīl ?", "Six", ["Cinq", "Sept", "Quatre"], "Croire en Allah, Ses anges, Ses livres, Ses messagers, le Jour dernier et le destin, en bien ou en mal.", "Muslim, hadith de Jibrīl (HadeethEnc n° 4563)"],
  [2, "Foi", "Lequel de ceux-ci est un article de la foi ?", "La foi au destin (qadar)", ["Le jeûne", "Le pèlerinage", "L'aumône"], "Les trois autres sont des piliers de l'islam, non des articles de la foi.", "Muslim, hadith de Jibrīl (HadeethEnc n° 4563)"],
  [2, "Foi", "Quels sont les trois niveaux de la religion dans le hadith de Jibrīl ?", "Islām, īmān, iḥsān", ["Islām, ṣalāt, zakāt", "Īmān, taqwā, ṣabr", "Tawḥīd, fiqh, tafsīr"], "Jibrīl interroge le Prophète ﷺ sur l'islam, la foi (īmān) et la vertu (iḥsān).", "Muslim, hadith de Jibrīl (HadeethEnc n° 4563)"],
  [2, "Foi", "Comment le Prophète ﷺ a-t-il défini l'iḥsān ?", "Adorer Allah comme si tu Le voyais", ["Faire beaucoup d'aumône", "Jeûner chaque jour", "Voyager pour le ḥajj"], "« Car si tu ne Le vois pas, Lui te voit certainement. »", "Muslim, hadith de Jibrīl (HadeethEnc n° 4563)"],
  [2, "Foi", "Combien de noms d'Allah le hadith mentionne-t-il ?", "Quatre-vingt-dix-neuf", ["Soixante-dix", "Cent", "Cent quatorze"], "« Allah possède quatre-vingt-dix-neuf noms, cent moins un. Quiconque les dénombre entrera au Paradis. »", "Bukhari et Muslim, hadith d'Abū Hurayra (HadeethEnc n° 64673)"],
  [2, "Foi", "Quel nom d'Allah signifie « Celui qui accepte le repentir » ?", "At-Tawwāb", ["Al-Jabbār", "Al-Qahhār", "Al-Mutakabbir"], "Le Coran évoque le repentir d'Adam : « Il est At-Tawwāb, le Miséricordieux. »", "Coran 2:37"],
  [2, "Coran", "Quelle est la plus longue sourate du Coran ?", "Al-Baqara", ["Āl ʿImrān", "An-Nisāʾ", "Al-Māʾida"], "Elle compte 286 versets.", "quran.com (sourate 2)"],
  [2, "Coran", "Dans quelle sourate se trouve le verset du Trône (āyat al-Kursī) ?", "Al-Baqara", ["Āl ʿImrān", "Yā Sīn", "Al-Kahf"], "C'est le verset 255 de la sourate 2.", "Coran 2:255"],
  [2, "Coran", "Quelle est la nuit « meilleure que mille mois » ?", "Laylat al-Qadr (la nuit du Destin)", ["La nuit d'ʿĀshūrāʾ", "La nuit de l'Hégire", "La nuit du vendredi"], "« La nuit d'al-Qadr est meilleure que mille mois. »", "Coran 97:3"],
  [2, "Coran", "Combien de portes compte l'Enfer d'après le Coran ?", "Sept", ["Huit", "Cinq", "Dix"], "« Il a sept portes ; à chaque porte, une part d'entre eux est assignée. »", "Coran 15:44"],
  [2, "Coran", "Quel mot désigne un Paradis cité dans la sourate an-Najm (53:15) ?", "Jannat al-Maʾwā", ["Saʿīr", "Laẓā", "Al-Ḥuṭama"], "« Auprès d'elle se trouve le jardin du refuge (jannat al-maʾwā). »", "Coran 53:15"],
  [2, "Coran", "Que raconte le début de la sourate al-Isrāʾ ?", "Le voyage nocturne du Prophète ﷺ", ["La naissance de ʿĪsā", "Le déluge", "La bataille de Badr"], "Allah a fait voyager Son serviteur de nuit, de la Mosquée sacrée à la Mosquée al-Aqṣā.", "Coran 17:1"],
  [2, "Coran", "Au verset 17:1, vers quelle mosquée Allah a-t-Il fait voyager Son serviteur de nuit, après la Mosquée sacrée ?", "La mosquée la plus lointaine (Al-Aqṣā)", ["Quba", "Al-Masjid an-Nabawī", "La Kaʿba"], "En 17:1, elle est mentionnée comme le terme du voyage nocturne, après la Mosquée sacrée.", "Coran 17:1"],
  [2, "Paradis", "Quelle porte du Paradis est appelée pour ceux qui jeûnent ?", "Ar-Rayyān", ["Al-Firdaws", "ʿAdn", "Al-Maʾwā"], "« Celui qui faisait partie des jeûneurs sera appelé par la porte Ar-Rayyān. »", "Bukhari et Muslim, hadith d'Abū Hurayra (HadeethEnc n° 4187)"],
  [2, "Paradis", "Par quelle porte sera appelé celui qui faisait partie des donateurs ?", "La porte de l'aumône", ["La porte du combat", "La porte du ḥajj", "Ar-Rayyān"], "Chaque catégorie de gens de bien est appelée par sa porte.", "Bukhari et Muslim, hadith d'Abū Hurayra (HadeethEnc n° 4187)"],
  [2, "Histoire", "À quel âge le Prophète ﷺ fut-il envoyé ?", "Quarante ans", ["Trente ans", "Cinquante ans", "Vingt-cinq ans"], "Ibn ʿAbbās : « Il fut envoyé à l'âge de quarante ans. »", "Bukhari et Muslim, hadith d'Ibn ʿAbbās (HadeethEnc n° 10975)"],
  [2, "Histoire", "Combien d'années le Prophète ﷺ a-t-il vécu à La Mecque en recevant la Révélation ?", "Treize ans", ["Dix ans", "Vingt-trois ans", "Huit ans"], "Puis il lui fut ordonné d'émigrer.", "Bukhari et Muslim, hadith d'Ibn ʿAbbās (HadeethEnc n° 10975)"],
  [2, "Histoire", "Quelle bataille le Coran évoque-t-il en disant « Allah vous a donné la victoire à … » ?", "Badr", ["Uḥud", "Al-Khandaq", "Al-Yarmūk"], "« Allah vous a déjà donné la victoire à Badr, alors que vous étiez humiliés. »", "Coran 3:123"],
  [3, "Histoire", "À quel âge le Prophète ﷺ est-il mort ?", "Soixante-trois ans", ["Soixante ans", "Soixante-dix ans", "Cinquante-trois ans"], "Après treize ans à La Mecque et dix ans après l'émigration.", "Bukhari et Muslim, hadith d'Ibn ʿAbbās (HadeethEnc n° 10975)"],
  [3, "Histoire", "Combien d'années le Prophète ﷺ a-t-il vécu après l'émigration ?", "Dix ans", ["Treize ans", "Vingt ans", "Cinq ans"], "Ibn ʿAbbās le rapporte dans le même hadith.", "Bukhari et Muslim, hadith d'Ibn ʿAbbās (HadeethEnc n° 10975)"],
  [3, "Histoire", "Quelle bataille le Coran cite-t-il en 9:25 (« le jour de … ») ?", "Ḥunayn", ["Badr", "Uḥud", "Tabūk"], "« …et le jour de Ḥunayn, lorsque votre nombre vous a rendus orgueilleux. »", "Coran 9:25"],
  [3, "Paradis", "Quel est le nom du plus haut degré du Paradis, d'après le Prophète ﷺ ?", "Al-Firdaws", ["Dār as-Salām", "ʿAdn", "Al-Maʾwā"], "Le Prophète ﷺ dit à la mère de Ḥāritha : « Ton fils a atteint al-Firdaws, le plus haut. »", "Bukhari, hadith d'Anas (HadeethEnc n° 3576)"],
  [3, "Enfer", "Dans la sourate an-Nisāʾ, de quel nom de l'Enfer est-il question ?", "Saʿīr", ["ʿAdn", "Al-Firdaws", "Al-Maʾwā"], "« …et ils brûleront bientôt dans une fournaise (saʿīr). »", "Coran 4:10"],
  [3, "Coran", "Quelle sourate contient la basmala dans une lettre de Sulaymān ?", "An-Naml", ["Al-Baqara", "Al-Kahf", "Yā Sīn"], "« Elle est de Sulaymān et elle dit : Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. »", "Coran 27:30"],
  [3, "Calendrier", "Combien de mois sacrés le Coran mentionne-t-il parmi les douze mois ?", "Quatre", ["Deux", "Six", "Trois"], "« Le nombre des mois auprès d'Allah est de douze… dont quatre sont sacrés. »", "Coran 9:36"],
  [3, "Calendrier", "Lequel de ces mois est sacré, selon le hadith d'Abū Bakra ?", "Rajab", ["Ramadan", "Chaʿbān", "Shawwāl"], "Les mois sacrés : Dhū l-Qaʿda, Dhū l-Ḥijja, al-Muḥarram et Rajab.", "Bukhari et Muslim, hadith d'Abū Bakra (HadeethEnc n° 10104)"],
  [3, "Calendrier", "Quel mois le Prophète ﷺ appelle-t-il « le mois d'Allah » pour son jeûne ?", "Al-Muḥarram", ["Rajab", "Chaʿbān", "Dhū l-Ḥijja"], "« Le meilleur jeûne après Ramadan est celui du mois d'Allah, al-Muḥarram. »", "Muslim, hadith d'Abū Hurayra (HadeethEnc n° 11261)"],
  [3, "Prière", "Quelle est la meilleure prière après la prière prescrite ?", "La prière nocturne", ["La prière de l'aube", "La prière du vendredi", "La prière de la fête"], "Même hadith : « …la meilleure prière après la prière prescrite est la prière nocturne. »", "Muslim, hadith d'Abū Hurayra (HadeethEnc n° 11261)"],
  [3, "Foi", "Selon le hadith des piliers, de quelle condition dépend le pèlerinage ?", "Avoir la possibilité de l'accomplir", ["Avoir un grand âge", "Être marié", "Avoir effectué la ʿumra"], "« …et que tu effectues le pèlerinage à la Demeure sacrée si tu en as la possibilité. »", "Muslim, hadith de Jibrīl (HadeethEnc n° 4563)"],
  [3, "Foi", "Quelle question de Jibrīl suit celle sur l'iḥsān dans le hadith ?", "Celle sur l'Heure", ["Celle sur la prière", "Celle sur le jeûne", "Celle sur le ḥajj"], "Le Prophète ﷺ répond : « L'interrogé n'en sait pas plus que celui qui l'interroge. »", "Muslim, hadith de Jibrīl (HadeethEnc n° 4563)"],
];

export const BASICS: BasicQ[] = RAW.map(([level, cat, q, correct, wrong, why, src], i) => ({ id: `bs-${i + 1}`, level, cat, q, correct, wrong, why, src }));
