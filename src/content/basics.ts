/**
 * Quiz « Bases de l'islam » — trois niveaux.
 * Faits élémentaires et largement consensuels. Chaque question porte une explication ;
 * une référence n'est indiquée que lorsqu'elle est certaine (Coran sourate:verset, ou recueil + numéro).
 * Contenu rédigé par l'équipe NOUR : à faire relire par une personne de science avant d'être considéré comme validé.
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

type T = [Level, string, string, string, [string, string, string], string, string?];
const RAW: T[] = [
  // ───── Niveau 1 ─────
  [1, "Piliers", "Combien y a-t-il de piliers de l'islam ?", "Cinq", ["Trois", "Quatre", "Six"], "L'islam est bâti sur cinq piliers : la shahāda, la prière, la zakāt, le jeûne de Ramadan et le pèlerinage.", "Bukhari 8"],
  [1, "Piliers", "Quel est le premier pilier de l'islam ?", "La shahāda (témoignage de foi)", ["La prière", "La zakāt", "Le jeûne"], "Témoigner qu'il n'y a de divinité qu'Allah et que Muḥammad ﷺ est Son messager.", "Bukhari 8"],
  [1, "Piliers", "Quelle phrase résume la shahāda ?", "Il n'y a de divinité qu'Allah et Muḥammad est Son messager", ["Allah est le plus grand", "Louange à Allah", "Qu'Allah te bénisse"], "C'est le témoignage de foi qui fait entrer dans l'islam."],
  [1, "Piliers", "Quel mois est celui du jeûne obligatoire ?", "Ramadan", ["Rajab", "Chaʿbān", "Muḥarram"], "Le jeûne de Ramadan est le quatrième pilier de l'islam."],
  [1, "Piliers", "Comment s'appelle l'aumône obligatoire ?", "La zakāt", ["Le ḥajj", "Le wuḍūʾ", "Le takbīr"], "La zakāt est le troisième pilier ; elle purifie les biens et soutient les nécessiteux."],
  [1, "Piliers", "Comment s'appelle le pèlerinage à La Mecque ?", "Le ḥajj", ["La zakāt", "La shahāda", "L'ʿīd"], "Il est obligatoire une fois dans la vie pour qui en a les moyens."],
  [1, "Prière", "Combien de prières obligatoires par jour ?", "Cinq", ["Trois", "Quatre", "Sept"], "Fajr, Ẓuhr, ʿAṣr, Maghrib et ʿIshāʾ."],
  [1, "Prière", "Vers quoi se tournent les musulmans pour prier ?", "La Kaʿba, à La Mecque", ["Médine", "Jérusalem", "L'est"], "Cette direction s'appelle la qibla."],
  [1, "Prière", "Quel jour a lieu la prière collective hebdomadaire ?", "Le vendredi", ["Le lundi", "Le jeudi", "Le dimanche"], "C'est la prière du vendredi (jumuʿa), précédée d'un sermon."],
  [1, "Prière", "Que signifie « Allāhu akbar » ?", "Allah est le plus grand", ["Louange à Allah", "Paix sur vous", "Au nom d'Allah"], "C'est le takbīr, prononcé dans la prière et lors de l'appel."],
  [1, "Coran", "Quel est le livre révélé au Prophète Muḥammad ﷺ ?", "Le Coran", ["Le Ṣaḥīḥ", "La Sīra", "Le Fiqh"], "Le Coran est la parole d'Allah révélée à Muḥammad ﷺ par l'ange Jibrīl."],
  [1, "Coran", "Combien de sourates compte le Coran ?", "114", ["99", "100", "120"], "Le Coran compte 114 sourates."],
  [1, "Coran", "Quelle est la première sourate du Coran ?", "Al-Fātiḥa", ["Al-Baqara", "Al-Ikhlāṣ", "An-Nās"], "« L'Ouverture » : elle est récitée à chaque unité de prière."],
  [1, "Coran", "Quelle est la dernière sourate du Coran ?", "An-Nās", ["Al-Falaq", "Al-Ikhlāṣ", "Al-Kawthar"], "An-Nās (« Les Hommes ») est la sourate 114."],
  [1, "Prophètes", "Qui est le dernier prophète ?", "Muḥammad ﷺ", ["ʿĪsā", "Mūsā", "Ibrāhīm"], "Il est le sceau des prophètes (Coran 33:40)."],
  [1, "Prophètes", "Qui fut le premier homme et le premier prophète ?", "Adam", ["Nūḥ", "Ibrāhīm", "Idrīs"], "Adam fut créé par Allah et fut le père de l'humanité."],
  [1, "Prophètes", "Quel ange apporta la révélation aux prophètes ?", "Jibrīl", ["Mikāʾīl", "Isrāfīl", "Mālik"], "Jibrīl (Gabriel) est l'ange de la révélation."],
  [1, "Prophètes", "Comment s'appelle la mère du prophète ʿĪsā ?", "Maryam", ["Khadīja", "Āsiya", "Ḥājar"], "Une sourate du Coran porte son nom : Maryam (19)."],
  [1, "Prophètes", "Quels prophètes ont élevé les fondations de la Kaʿba ?", "Ibrāhīm et Ismāʿīl", ["Nūḥ et Hūd", "Mūsā et Hārūn", "Yūsuf et Yaʿqūb"], "Le Coran le rapporte en 2:127."],
  [1, "Histoire", "Dans quelle ville le Prophète ﷺ est-il né ?", "La Mecque", ["Médine", "Jérusalem", "Ṭāʾif"], "Il est né à La Mecque."],
  [1, "Histoire", "Vers quelle ville le Prophète ﷺ a-t-il émigré ?", "Médine", ["La Mecque", "Jérusalem", "Damas"], "C'est l'Hégire (hijra) : l'émigration de La Mecque à Médine."],
  [1, "Histoire", "Qui fut le premier muezzin de l'islam ?", "Bilāl ibn Rabāḥ", ["ʿUmar", "Abū Bakr", "ʿAlī"], "Bilāl fut le muezzin du Prophète ﷺ."],
  [1, "Fêtes", "Comment s'appelle la fête qui suit Ramadan ?", "ʿĪd al-Fiṭr", ["ʿĪd al-Aḍḥā", "Laylat al-Qadr", "ʿĀshūrāʾ"], "Elle marque la fin du jeûne de Ramadan."],
  [1, "Fêtes", "Quelle fête commémore le sacrifice d'Ibrāhīm ?", "ʿĪd al-Aḍḥā", ["ʿĪd al-Fiṭr", "Laylat al-Qadr", "Le Mawlid"], "Elle a lieu après le jour de ʿArafa, pendant le ḥajj."],
  [1, "Quotidien", "Que dit-on avant de manger ?", "Bismillāh (au nom d'Allah)", ["Al-ḥamdu lillāh", "Subḥān Allāh", "Astaghfirullāh"], "Mentionner le nom d'Allah avant le repas attire la bénédiction."],
  [1, "Quotidien", "Que signifie « as-salāmu ʿalaykum » ?", "Que la paix soit sur vous", ["Bonne journée", "Qu'Allah te protège", "Merci"], "C'est la salutation des musulmans ; on répond « wa ʿalaykum as-salām »."],
  // ───── Niveau 2 ─────
  [2, "Foi", "Combien y a-t-il d'articles de la foi (īmān) ?", "Six", ["Cinq", "Sept", "Quatre"], "Croire en Allah, Ses anges, Ses livres, Ses messagers, le Jour dernier et le destin.", "Muslim 8"],
  [2, "Foi", "Lequel de ceux-ci est un article de la foi ?", "La foi au destin (qadar)", ["Le jeûne", "Le pèlerinage", "L'aumône"], "Les trois autres sont des piliers de l'islam, non des articles de la foi.", "Muslim 8"],
  [2, "Foi", "Combien de noms d'Allah sont mentionnés dans le hadith des « quatre-vingt-dix-neuf noms » ?", "99", ["70", "100", "114"], "« Allah a quatre-vingt-dix-neuf noms, cent moins un. »", "Bukhari 2736"],
  [2, "Foi", "Quel nom d'Allah est répété au début de chaque sourate (sauf une) dans la basmala ?", "Ar-Raḥmān, ar-Raḥīm", ["Al-Malik", "Al-Ḥayy", "Al-ʿAlīm"], "La basmala : « Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux »."],
  [2, "Prière", "Combien d'unités (rakʿa) comporte la prière obligatoire du Fajr ?", "2", ["3", "4", "1"], "Fajr : 2 ; Ẓuhr : 4 ; ʿAṣr : 4 ; Maghrib : 3 ; ʿIshāʾ : 4 (hors voyage)."],
  [2, "Prière", "Combien d'unités comporte le Maghrib ?", "3", ["2", "4", "5"], "Le Maghrib est la prière obligatoire de trois unités."],
  [2, "Coran", "Quelle est la plus longue sourate du Coran ?", "Al-Baqara", ["Āl ʿImrān", "An-Nisāʾ", "Al-Māʾida"], "Al-Baqara compte 286 versets."],
  [2, "Coran", "Dans quelle sourate se trouve le verset du Trône (āyat al-Kursī) ?", "Al-Baqara", ["Āl ʿImrān", "Yā Sīn", "Al-Kahf"], "C'est le verset 255 de la sourate 2.", "Coran 2:255"],
  [2, "Coran", "Combien de versets compte la sourate al-Fātiḥa ?", "Sept", ["Cinq", "Dix", "Trois"], "On l'appelle aussi « les sept redoublés »."],
  [2, "Coran", "Quelle sourate vaut le tiers du Coran selon un hadith ?", "Al-Ikhlāṣ", ["Al-Fātiḥa", "An-Nās", "Al-Kawthar"], "Le Prophète ﷺ a dit que « Qul huwa Allāhu aḥad » équivaut au tiers du Coran.", "Bukhari 5013"],
  [2, "Coran", "Quelle fut la première parole révélée du Coran ?", "« Lis ! » (Iqraʾ)", ["« Ô vous qui croyez »", "« Au nom d'Allah »", "« Dis : Il est Allah, Unique »"], "Les premiers versets de la sourate al-ʿAlaq (96:1-5).", "Coran 96:1"],
  [2, "Coran", "Quelle est la nuit meilleure que mille mois ?", "Laylat al-Qadr", ["Laylat al-Barāʾa", "La nuit de l'Hégire", "La nuit d'ʿĀshūrāʾ"], "Elle se situe en Ramadan, selon le Coran.", "Coran 97:3"],
  [2, "Paradis", "Quelle porte du Paradis est réservée à ceux qui jeûnent ?", "Ar-Rayyān", ["Al-Firdaws", "ʿAdn", "Al-Maʾwā"], "Ceux qui jeûnent y seront appelés ; nul autre n'y entre.", "Bukhari 1896"],
  [2, "Paradis", "Combien de portes le Paradis possède-t-il ?", "Huit", ["Sept", "Cinq", "Douze"], "Le hadith mentionne huit portes au Paradis.", "Bukhari 3257"],
  [2, "Paradis", "Combien de portes l'Enfer possède-t-il ?", "Sept", ["Huit", "Cinq", "Dix"], "Le Coran dit : « Il a sept portes. »", "Coran 15:44"],
  [2, "Paradis", "Quel mot désigne le Paradis en arabe ?", "Al-Janna", ["Al-Jaḥīm", "An-Nār", "Al-Barzakh"], "Al-Janna signifie littéralement « le jardin »."],
  [2, "Paradis", "Quel mot désigne l'Enfer en arabe ?", "Jahannam", ["Al-Janna", "Al-Firdaws", "Dār as-Salām"], "Jahannam est l'un des noms de l'Enfer dans le Coran."],
  [2, "Histoire", "En quelle année de l'ère chrétienne a eu lieu l'Hégire ?", "622", ["570", "632", "610"], "L'Hégire (622 apr. J.-C.) est le point de départ du calendrier hégirien."],
  [2, "Histoire", "Qui fut le premier calife après le Prophète ﷺ ?", "Abū Bakr aṣ-Ṣiddīq", ["ʿUmar", "ʿUthmān", "ʿAlī"], "Il dirigea la communauté après la mort du Prophète ﷺ."],
  [2, "Histoire", "Quelle fut la première épouse du Prophète ﷺ ?", "Khadīja bint Khuwaylid", ["ʿĀʾisha", "Ḥafṣa", "Zaynab"], "Elle fut aussi la première à croire en lui."],
  [2, "Histoire", "Dans quelle grotte le Prophète ﷺ reçut-il la première révélation ?", "La grotte de Ḥirāʾ", ["La grotte de Thawr", "La grotte d'al-Kahf", "Aucune"], "Elle est proche de La Mecque, sur le mont an-Nūr."],
  [2, "Histoire", "Quelle fut la première grande bataille de l'islam ?", "Badr", ["Uḥud", "Al-Khandaq", "Ḥunayn"], "Elle eut lieu la 2e année de l'Hégire."],
  [2, "Calendrier", "Quel est le premier mois du calendrier hégirien ?", "Muḥarram", ["Ramadan", "Rajab", "Dhū l-Ḥijja"], "Le calendrier hégirien compte douze mois lunaires."],
  [2, "Calendrier", "Quel est le neuvième mois du calendrier hégirien ?", "Ramadan", ["Chaʿbān", "Shawwāl", "Rajab"], "Ramadan est le mois du jeûne."],
  [2, "Prophètes", "Quel prophète fut avalé par un grand poisson ?", "Yūnus", ["Ayyūb", "Yūsuf", "Hūd"], "Le Coran raconte son histoire (21:87-88 ; 37:139-148)."],
  [2, "Mosquées", "Quelle grande mosquée se trouve à Jérusalem ?", "Al-Aqṣā", ["Quba", "Al-Masjid an-Nabawī", "Al-Masjid al-Ḥarām"], "Al-Aqṣā est l'une des trois mosquées vers lesquelles on voyage.", "Bukhari 1189"],
  [2, "Piliers", "Quel est le taux habituel de la zakāt sur l'épargne imposable ?", "2,5 %", ["10 %", "20 %", "1 %"], "Selon l'avis courant des savants, sur les biens atteignant le nisāb pendant une année lunaire."],
  // ───── Niveau 3 ─────
  [3, "Paradis", "Quel est le nom du plus haut niveau du Paradis ?", "Al-Firdaws", ["Dār as-Salām", "ʿAdn", "Al-Maʾwā"], "Le Prophète ﷺ a dit : « Al-Firdaws est le milieu du Paradis et son niveau le plus haut. »", "Bukhari 2790"],
  [3, "Paradis", "Selon le hadith, que se passe-t-il quand les jeûneurs sont entrés par ar-Rayyān ?", "La porte est fermée derrière eux", ["Elle reste ouverte", "Tout le monde peut entrer", "Elle est détruite"], "Nul autre qu'eux n'y entre ; une fois entrés, elle est fermée.", "Bukhari 1896"],
  [3, "Paradis", "Lequel de ces noms désigne un Paradis cité dans le Coran ?", "Jannat al-Maʾwā", ["Saʿīr", "Laẓā", "Al-Ḥuṭama"], "Les trois autres sont des noms de l'Enfer ; al-Maʾwā est cité en 53:15.", "Coran 53:15"],
  [3, "Paradis", "Lequel de ces noms désigne l'Enfer dans le Coran ?", "Saʿīr", ["ʿAdn", "Al-Firdaws", "Al-Maʾwā"], "Saʿīr (la fournaise) est l'un des noms de l'Enfer.", "Coran 4:10"],
  [3, "Hadith", "Quels sont les deux recueils appelés « les deux Ṣaḥīḥ » ?", "Bukhari et Muslim", ["Tirmidhī et Abū Dāwūd", "Nasāʾī et Ibn Māja", "Mālik et Aḥmad"], "On les considère comme les recueils les plus fiables."],
  [3, "Hadith", "Lequel de ces recueils fait partie des « six livres » ?", "Sunan at-Tirmidhī", ["Riyāḍ aṣ-Ṣāliḥīn", "Bulūgh al-Marām", "Al-Adab al-Mufrad"], "Les six : Bukhari, Muslim, Abū Dāwūd, Tirmidhī, Nasāʾī, Ibn Māja."],
  [3, "Hadith", "Quels sont les trois niveaux de la religion dans le hadith de Jibrīl ?", "Islām, īmān, iḥsān", ["Islām, ṣalāt, zakāt", "Īmān, taqwā, ṣabr", "Tawḥīd, fiqh, tafsīr"], "Le hadith de Jibrīl distingue la soumission, la foi et l'excellence.", "Muslim 8"],
  [3, "Hadith", "Selon le hadith de Jibrīl, comment définit-on l'iḥsān ?", "Adorer Allah comme si tu Le voyais", ["Faire beaucoup d'aumône", "Jeûner chaque jour", "Voyager pour le ḥajj"], "« Et si tu ne Le vois pas, Lui te voit. »", "Muslim 8"],
  [3, "Coran", "Quelle sourate ne commence pas par la basmala ?", "At-Tawba", ["Al-Anfāl", "Yūnus", "Al-Aʿrāf"], "At-Tawba (sourate 9) est la seule sans basmala initiale."],
  [3, "Coran", "Quelle sourate contient la basmala deux fois ?", "An-Naml", ["Al-Baqara", "Al-Kahf", "Yā Sīn"], "Au début, et dans la lettre de Sulaymān (27:30).", "Coran 27:30"],
  [3, "Coran", "Quel prophète est le plus souvent cité dans le Coran ?", "Mūsā", ["Ibrāhīm", "ʿĪsā", "Nūḥ"], "Son nom revient plus de cent fois."],
  [3, "Coran", "Que décrit le début de la sourate al-Isrāʾ (17:1) ?", "Le voyage nocturne du Prophète ﷺ", ["La naissance de ʿĪsā", "Le déluge", "La bataille de Badr"], "Le voyage de La Mecque à Jérusalem, suivi du miʿrāj.", "Coran 17:1"],
  [3, "Histoire", "Avant la Kaʿba, vers quelle direction les musulmans priaient-ils ?", "Jérusalem", ["Médine", "Ṭāʾif", "L'est"], "Le changement de qibla est mentionné en 2:144.", "Coran 2:144"],
  [3, "Histoire", "Quelle bataille eut lieu en l'an 3 de l'Hégire ?", "Uḥud", ["Badr", "Ḥunayn", "Al-Yarmūk"], "Elle se déroula près du mont Uḥud, à Médine."],
  [3, "Histoire", "En quelle année de l'Hégire eut lieu la conquête de La Mecque ?", "8", ["2", "5", "10"], "Le Prophète ﷺ entra dans La Mecque la 8e année."],
  [3, "Histoire", "Qui était le quatrième calife bien guidé ?", "ʿAlī ibn Abī Ṭālib", ["Abū Bakr", "ʿUmar", "ʿUthmān"], "Les quatre : Abū Bakr, ʿUmar, ʿUthmān, ʿAlī."],
  [3, "Histoire", "Quel compagnon est surnommé « al-Fārūq » ?", "ʿUmar ibn al-Khaṭṭāb", ["Abū Bakr", "ʿUthmān", "Khālid"], "« Celui qui distingue le vrai du faux »."],
  [3, "Histoire", "Quel oncle protégea le Prophète ﷺ à La Mecque ?", "Abū Ṭālib", ["Ḥamza", "Al-ʿAbbās", "Abū Lahab"], "Il le protégea jusqu'à sa mort, sans embrasser l'islam."],
  [3, "Histoire", "Vers quel pays la première émigration des musulmans eut-elle lieu ?", "L'Abyssinie", ["Médine", "La Syrie", "Le Yémen"], "Les musulmans persécutés y trouvèrent refuge auprès du Négus."],
  [3, "Calendrier", "Lequel de ces mois est un mois sacré ?", "Rajab", ["Ramadan", "Chaʿbān", "Shawwāl"], "Les quatre mois sacrés : Dhū l-Qaʿda, Dhū l-Ḥijja, Muḥarram et Rajab.", "Coran 9:36"],
  [3, "Calendrier", "Quel jour du mois de Dhū l-Ḥijja est le jour de ʿArafa ?", "Le 9", ["Le 1er", "Le 10", "Le 12"], "Le jour de ʿArafa est le 9 ; l'ʿĪd al-Aḍḥā est le 10."],
  [3, "Piliers", "Comment s'appelle le petit pèlerinage ?", "La ʿumra", ["Le ḥajj", "Le ṭawāf", "Le saʿy"], "La ʿumra peut être accomplie toute l'année."],
  [3, "Noms d'Allah", "Quel nom d'Allah signifie « Celui qui accepte le repentir » ?", "At-Tawwāb", ["Al-Jabbār", "Al-Qahhār", "Al-Mutakabbir"], "At-Tawwāb : Celui qui revient toujours vers Son serviteur par le pardon."],
];

export const BASICS: BasicQ[] = RAW.map(([level, cat, q, correct, wrong, why, src], i) => ({ id: `bs-${i + 1}`, level, cat, q, correct, wrong, why, src }));
