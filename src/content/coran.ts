/**
 * Questionnaires thématiques sur le Coran.
 * Chaque question s'appuie sur UN verset dont le texte (arabe + traduction Hamidullah) vient de quran.com ;
 * la bonne réponse est tirée directement du texte du verset. Niveau 1 : le verset est affiché avant la question.
 * Niveau 2 : le verset n'est révélé qu'après la réponse. Aucune interprétation ni avis juridique.
 * Formulation des questions et des réponses fausses : rédigée par l'équipe Hadith du jour (relecture par une personne de science recommandée).
 */
export { VERSES } from "./coran-verses.gen";

export type CLevel = 1 | 2;
export interface CoranQ { theme: string; level: CLevel; ref: string; q: string; correct: string; wrong: [string, string, string] }

export const THEMES: Array<{ id: string; name: string; desc: string }> = [
  { id: "argent", name: "L'argent", desc: "Dette, commerce, dépense, générosité." },
  { id: "amour", name: "L'amour", desc: "Affection, fraternité, amour d'Allah." },
  { id: "liberte", name: "La liberté", desc: "Choix, religion, affranchissement." },
  { id: "famille", name: "La famille", desc: "Parents, époux, liens du sang." },
  { id: "paradis", name: "Le Paradis", desc: "Jardins, portes et récompense." },
  { id: "enfer", name: "L'Enfer", desc: "Avertissements du Coran." },
  { id: "savoir", name: "Savoir et patience", desc: "Science, endurance, confiance." },
];

type R = [string, CLevel, string, string, string, [string, string, string]];
const RAW: R[] = [
  ["argent", 1, "2:275", "Selon ce verset, qu'a rendu licite Allah ?", "Le commerce", ["L'intérêt usuraire", "Le gaspillage", "La dette sans écrit"]],
  ["argent", 1, "2:275", "Et qu'a-t-Il rendu illicite ?", "L'intérêt usuraire", ["Le commerce", "Le négoce par consentement mutuel", "La dépense dans le sentier d'Allah"]],
  ["argent", 1, "2:282", "Quand on contracte une dette à échéance déterminée, que demande le verset ?", "La mettre par écrit", ["La garder secrète", "La rembourser aussitôt", "La confier à un seul témoin"]],
  ["argent", 2, "2:282", "Pour une marchandise présente que l'on négocie entre soi, que dit le verset de l'écrit ?", "Il n'y a pas de péché à ne pas l'écrire", ["Il faut toujours l'écrire", "Il est interdit de la négocier", "Il faut trois témoins"]],
  ["argent", 1, "2:261", "À quoi ressemblent ceux qui dépensent leurs biens dans le sentier d'Allah ?", "À un grain d'où naissent sept épis, à cent grains l'épi", ["À un arbre aux racines profondes", "À une lampe dans une niche", "À un fleuve qui ne tarit pas"]],
  ["argent", 1, "17:29", "Quels deux excès ce verset déconseille-t-il (main enchaînée au cou / main trop étendue) ?", "L'avarice et la dépense excessive", ["Le travail et le repos", "La zakāt et la ṣadaqa", "Le commerce et l'emprunt"]],
  ["argent", 1, "25:67", "Comment se comportent ceux qui dépensent, selon ce verset ?", "Ni prodigues ni avares, ils se tiennent au juste milieu", ["Ils donnent tout ce qu'ils possèdent", "Ils épargnent tout", "Ils ne dépensent qu'en cachette"]],
  ["argent", 2, "17:27", "Selon ce verset, les gaspilleurs sont…", "les frères des diables", ["les amis des anges", "les héritiers de la terre", "les gens du Jardin"]],
  ["argent", 1, "64:15", "Selon ce verset, que sont vos biens et vos enfants ?", "Une tentation", ["Une preuve de rang", "Une récompense immédiate", "Une garantie du Paradis"]],
  ["argent", 2, "4:29", "Comment le verset demande-t-il d'acquérir les biens, plutôt que de les manger illégalement ?", "Par un négoce licite, par consentement mutuel", ["Par l'héritage uniquement", "Par la force", "Par la ruse dans le contrat"]],
  ["argent", 2, "2:267", "Que dit ce verset à propos de ce que l'on dépense ?", "Dépenser des meilleures choses que l'on a gagnées, sans se tourner vers ce qui est vil", ["Dépenser seulement le reste dont on n'a plus besoin", "Dépenser uniquement en cachette", "Dépenser le plus vil pour garder le meilleur"]],
  ["argent", 1, "17:26", "À qui ce verset ordonne-t-il de donner ce qui lui est dû ?", "Au proche parent, au pauvre et au voyageur", ["Aux riches voisins", "Aux marchands", "Aux souverains"]],

  ["amour", 1, "30:21", "Qu'a mis Allah entre les époux, selon ce verset ?", "De l'affection et de la bonté", ["De la richesse et de la gloire", "De la crainte et de la distance", "De la rivalité"]],
  ["amour", 1, "30:21", "Dans quel but Allah a-t-Il créé des épouses, selon ce verset ?", "Pour que vous viviez en tranquillité avec elles", ["Pour que vous héritiez d'elles", "Pour qu'elles gèrent vos biens", "Pour que vous voyagiez"]],
  ["amour", 1, "3:31", "Que faut-il faire, selon ce verset, si l'on aime vraiment Allah ?", "Suivre le Prophète ﷺ (Allah nous aimera alors)", ["Jeûner chaque jour", "S'isoler des gens", "Donner tous ses biens"]],
  ["amour", 2, "2:165", "Selon ce verset, qui sont les plus ardents en l'amour d'Allah ?", "Les croyants", ["Les riches", "Les injustes", "Les savants"]],
  ["amour", 1, "19:96", "À qui le Tout Miséricordieux accordera-t-Il Son amour ?", "À ceux qui croient et font de bonnes œuvres", ["À ceux qui parlent beaucoup", "À ceux qui possèdent beaucoup", "À ceux qui voyagent"]],
  ["amour", 1, "49:10", "Que sont les croyants entre eux, selon ce verset ?", "Des frères", ["Des rivaux", "Des voisins", "Des étrangers"]],
  ["amour", 2, "3:159", "Que dit ce verset de ce qui serait arrivé si le Prophète ﷺ avait été rude, au cœur dur ?", "Ils se seraient enfuis de son entourage", ["Ils l'auraient suivi davantage", "Ils auraient quitté la ville", "Rien n'aurait changé"]],
  ["amour", 2, "3:159", "Qui Allah aime-t-Il, selon la fin de ce verset ?", "Ceux qui Lui font confiance", ["Ceux qui voyagent", "Les puissants", "Ceux qui parlent peu"]],

  ["liberte", 1, "2:256", "Que dit ce verset à propos de la contrainte en religion ?", "Nulle contrainte en religion", ["Elle est permise envers ses proches", "Elle est obligatoire pour les enfants", "Elle dépend de la loi du pays"]],
  ["liberte", 2, "2:256", "Qu'est-ce que saisit celui qui mécroit au Rebelle (Tâghût) et croit en Allah ?", "L'anse la plus solide, qui ne peut se briser", ["Le plus haut rang", "Le trésor caché", "La clé du Jardin"]],
  ["liberte", 1, "18:29", "D'où émane la vérité, selon ce verset ?", "De votre Seigneur", ["Des savants", "Des ancêtres", "De la majorité"]],
  ["liberte", 1, "109:6", "Complète : « À vous votre religion, et à moi … »", "ma religion", ["mon chemin", "ma famille", "ma terre"]],
  ["liberte", 2, "90:13", "Selon la traduction, que signifie « délier un joug » dans ce verset ?", "Affranchir un esclave", ["Voyager", "Jeûner un jour", "Pardonner une dette"]],
  ["liberte", 2, "3:104", "Que doit faire la communauté issue de vous, selon ce verset ?", "Appeler au bien, ordonner le convenable et interdire le blâmable", ["Conquérir de nouvelles terres", "Se tenir à l'écart du monde", "Accumuler des richesses"]],

  ["famille", 1, "17:23", "Quelle parole ce verset interdit-il d'adresser à ses parents âgés ?", "« Fi ! »", ["« Salut »", "« Pardon »", "« Adieu »"]],
  ["famille", 1, "17:23", "Quelles paroles faut-il leur adresser ?", "Des paroles affectueuses", ["Des paroles sévères", "Des paroles brèves", "Des paroles rares"]],
  ["famille", 1, "17:24", "Que faut-il abaisser pour eux, par miséricorde ?", "L'aile de l'humilité", ["Le regard", "La voix", "Les armes"]],
  ["famille", 2, "31:14", "Quelle durée est donnée pour le sevrage dans ce verset ?", "Deux ans", ["Un an", "Trois ans", "Quarante jours"]],
  ["famille", 2, "46:15", "Quelle durée ce verset donne-t-il pour la gestation et le sevrage ensemble ?", "Trente mois", ["Douze mois", "Deux ans", "Neuf mois"]],
  ["famille", 2, "46:15", "À quel âge l'homme du verset invoque-t-il son Seigneur, après avoir atteint ses pleines forces ?", "Quarante ans", ["Vingt ans", "Trente ans", "Soixante ans"]],
  ["famille", 1, "66:6", "Que demande ce verset de préserver du Feu ?", "Ses personnes et ses familles", ["Ses biens", "Ses voisins", "Ses récoltes"]],
  ["famille", 2, "4:19", "Que dit ce verset à propos de l'attitude envers les épouses ?", "Se comporter convenablement envers elles", ["S'éloigner d'elles", "Hériter d'elles contre leur gré", "Ne plus leur parler"]],
  ["famille", 2, "4:1", "Que faut-il craindre de rompre, selon ce verset ?", "Les liens du sang", ["Les contrats", "Les promesses de voyage", "Les alliances politiques"]],
  ["famille", 1, "31:14", "Envers qui doit-on être reconnaissant, avec Allah, selon ce verset ?", "Envers ses parents", ["Envers ses voisins", "Envers ses enseignants", "Envers ses amis"]],

  ["paradis", 1, "3:133", "Comment est décrit le Jardin préparé pour les pieux ?", "Large comme les cieux et la terre", ["Haut comme les montagnes", "Proche comme l'horizon", "Entouré de remparts"]],
  ["paradis", 1, "32:17", "Que sait-on de ce qui est réservé comme réjouissance pour les yeux ?", "Aucun être ne le sait", ["Seuls les savants le savent", "Tout le monde le connaît", "Seuls les prophètes le voient"]],
  ["paradis", 2, "55:46", "Combien de jardins pour celui qui aura craint de comparaître devant son Seigneur ?", "Deux", ["Un", "Quatre", "Sept"]],
  ["paradis", 1, "39:73", "Comment les pieux sont-ils conduits au Paradis ?", "Par groupes", ["Un par un", "Dans l'obscurité", "Sur des montures"]],
  ["paradis", 2, "39:73", "Que leur disent les gardiens quand les portes s'ouvrent ?", "« Salut à vous ! Vous avez été bons : entrez donc, pour y demeurer éternellement. »", ["« Attendez le jugement. »", "« Revenez demain. »", "« Qui êtes-vous ? »"]],
  ["paradis", 2, "13:23", "Par où les Anges entreront-ils auprès d'eux, dans les jardins d'Éden ?", "De chaque porte", ["D'une seule porte", "Par le toit", "Par la porte de l'est"]],

  ["enfer", 1, "15:44", "D'après ce verset, qui suit l'évocation de l'Enfer, combien de portes a-t-il ?", "Sept", ["Quatre", "Huit", "Douze"]],
  ["enfer", 2, "4:56", "Chaque fois que leurs peaux auront été consumées, que leur donne-t-on ?", "D'autres peaux, afin qu'ils goûtent au châtiment", ["De l'eau fraîche", "Un répit", "Des vêtements"]],
  ["enfer", 2, "104:6", "Complète : « Le Feu … d'Allah »", "attisé", ["éteint", "tiède", "lointain"]],
  ["enfer", 1, "39:71", "Comment les mécréants sont-ils conduits à l'Enfer ?", "Par groupes", ["Un à un", "Dans le silence", "Avec leurs richesses"]],
  ["enfer", 2, "39:71", "Que leur demandent les gardiens quand les portes s'ouvrent ?", "Des messagers de chez vous ne vous sont-ils pas venus ?", ["Pourquoi êtes-vous venus si tôt ?", "Où sont vos biens ?", "Qui vous a conduits ici ?"]],
  ["enfer", 2, "18:29", "Comment est l'eau donnée à ceux qui implorent à boire, selon ce verset ?", "Comme du métal fondu, brûlant les visages", ["Glacée", "Salée", "Tiède et douce"]],

  ["savoir", 1, "20:114", "Quelle invocation ce verset demande-t-il de dire ?", "« Mon Seigneur ! Accrois mon savoir ! »", ["« Mon Seigneur ! Accrois mes biens ! »", "« Mon Seigneur ! Éloigne les épreuves ! »", "« Mon Seigneur ! Fais-moi voyager ! »"]],
  ["savoir", 1, "39:9", "Complète : « Sont-ils égaux, ceux qui savent et ceux … »", "qui ne savent pas", ["qui voyagent", "qui dorment", "qui parlent"]],
  ["savoir", 2, "58:11", "Qui Allah élèvera-t-Il en degrés, selon ce verset ?", "Ceux qui ont cru et ceux qui ont reçu le savoir", ["Les riches", "Les puissants", "Les plus âgés"]],
  ["savoir", 1, "94:5", "Selon ce verset, qu'y a-t-il à côté de la difficulté ?", "Une facilité", ["Une autre difficulté", "Un oubli", "Un repos"]],
  ["savoir", 1, "2:153", "Où ce verset invite-t-il à chercher assistance ?", "Dans l'endurance et la prière", ["Dans la richesse", "Dans le nombre", "Dans le voyage"]],
  ["savoir", 1, "13:28", "Par quoi les cœurs se tranquillisent-ils, selon ce verset ?", "Par l'évocation d'Allah", ["Par la richesse", "Par le sommeil", "Par le voyage"]],
  ["savoir", 2, "65:3", "Que fait Allah pour celui qui place sa confiance en Lui ?", "Il lui suffit", ["Il l'oublie", "Il le laisse seul", "Il le met à l'épreuve sans fin"]],
];

export const CORAN_QS: CoranQ[] = RAW.map(([theme, level, ref, q, correct, wrong]) => ({ theme, level, ref, q, correct, wrong }));
