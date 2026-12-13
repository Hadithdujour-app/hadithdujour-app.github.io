/**
 * Mini-lexique : mots du français qui peuvent poser problème dans les traductions, avec une définition en une ligne.
 * Ce sont des définitions de vocabulaire (sens des mots français), pas des explications religieuses ni des avis juridiques.
 */
type G = [string[], string, string];
const RAW: G[] = [
  [["usuraires?", "usure"], "usure", "Intérêt exigé sur un prêt d'argent, au-delà de ce qui est juste."],
  [["illicites?"], "illicite", "Interdit par la loi religieuse."],
  [["licites?"], "licite", "Permis par la loi religieuse."],
  [["gaspill\\p{L}*"], "gaspiller", "Dépenser sans mesure, pour rien."],
  [["prodigues?"], "prodigue", "Qui dépense avec excès."],
  [["avares?", "avarice"], "avare", "Qui refuse de dépenser ou de donner."],
  [["débiteurs?"], "débiteur", "Personne qui doit de l'argent."],
  [["scribes?"], "scribe", "Personne chargée d'écrire un acte ou un texte."],
  [["échéances?"], "échéance", "Date à laquelle une dette doit être payée."],
  [["négoces?", "négociez"], "négoce", "Commerce, achat et vente."],
  [["mécroit", "mécru", "mécréants?"], "mécroire", "Ne pas croire ; refuser la foi."],
  [["anse"], "anse", "Poignée qui permet de saisir et de tenir un objet."],
  [["joug"], "joug", "Pièce de bois qui lie des bêtes ; au sens figuré, une servitude."],
  [["affranchir"], "affranchir", "Rendre libre une personne esclave."],
  [["exhortation", "exhorté"], "exhortation", "Conseil pressant qui pousse à bien agir."],
  [["exalté"], "exalté", "Élevé, glorifié très haut."],
  [["concorde"], "concorde", "Entente, paix entre des personnes."],
  [["blâmables?", "blâmé"], "blâmable", "Qui mérite des reproches."],
  [["sevrage"], "sevrage", "Arrêt de l'allaitement d'un enfant."],
  [["gestation"], "gestation", "Durée de la grossesse."],
  [["postérité"], "postérité", "Les descendants."],
  [["ascendants"], "ascendants", "Parents, grands-parents et ancêtres."],
  [["conjoints"], "conjoints", "Les époux et les épouses."],
  [["pieux"], "pieux", "Qui respecte profondément Allah et Ses commandements."],
  [["miséricorde"], "miséricorde", "Bonté et pardon envers ceux qui en ont besoin."],
  [["omniscient"], "omniscient", "Qui sait tout."],
  [["audient"], "audient", "Qui entend tout."],
  [["ingrat"], "ingrat", "Qui ne montre pas de reconnaissance."],
  [["combustible"], "combustible", "Ce qui alimente un feu."],
  [["attisé"], "attisé", "Rendu plus ardent, ravivé."],
  [["consumées"], "consumé", "Entièrement brûlé."],
  [["récidive"], "récidiver", "Recommencer la même faute."],
  [["implor\\p{L}*"], "implorer", "Demander avec insistance et humilité."],
  [["abreuvera"], "abreuver", "Donner à boire."],
  [["fondu"], "fondu", "Devenu liquide sous l'effet de la chaleur."],
  [["tentation"], "tentation", "Ce qui pousse à mal agir."],
  [["tranquillisent"], "tranquilliser", "Rendre calme, apaiser."],
  [["endurance", "endurants?"], "endurance", "Capacité à supporter une épreuve avec patience."],
  [["brusque"], "brusquer", "Traiter durement, sans ménagement."],
  [["vil", "vils?"], "vil", "Sans valeur, méprisable."],
  [["indûment"], "indûment", "Sans raison légitime."],
  [["perversité"], "perversité", "Penchant à faire le mal."],
  [["péchés?"], "péché", "Faute commise envers Allah."],
  [["ravir"], "ravir", "Prendre, enlever."],
  [["aversion"], "aversion", "Forte répugnance envers quelqu'un ou quelque chose."],
  [["agrées?", "agréez"], "agréer", "Accepter, trouver satisfaisant."],
  [["acquittez(?:-vous)?"], "s'acquitter", "Payer ou remplir une obligation."],
  [["dévotion"], "dévotion", "Attachement fervent à l'adoration."],
  [["prosterné"], "prosterné", "Front contre le sol, en prosternation."],
  [["degrés"], "degrés", "Rangs, niveaux."],
  [["enjoint"], "enjoindre", "Ordonner avec autorité."],
  [["décrété"], "décréter", "Décider avec autorité."],
  [["avéré"], "avéré", "Reconnu comme vrai."],
  [["cernent"], "cerner", "Entourer de tous côtés."],
  [["chagriné"], "chagriné", "Rempli de tristesse."],
  [["consentement"], "consentement", "Accord donné librement."],
  [["concourez"], "concourir", "Faire effort ensemble vers un but."],
  [["intègres"], "intègre", "Honnête, droit."],
  [["susceptible"], "susceptible de", "Capable de, apte à."],
  [["équitable"], "équitable", "Juste, qui ne favorise personne."],
  [["émane"], "émaner", "Provenir de."],
  [["entrevoir"], "entrevoir", "Apercevoir à peine."],
  [["bienfaisance"], "bienfaisance", "Fait de faire du bien aux autres."],
  [["mutuel"], "mutuel", "Réciproque, de part et d'autre."],
  [["ménagera"], "ménager", "Réserver, préparer pour quelqu'un."],
  [["aumône"], "aumône", "Don fait aux pauvres."],
  [["cortège"], "cortège", "Groupe de personnes qui avancent ensemble."],
  [["funèbre"], "funèbre", "Qui concerne un enterrement."],
  [["émigration", "émigré"], "émigration", "Fait de quitter sa ville ou son pays pour s'installer ailleurs."],
  [["éloges", "encens\\p{L}*"], "éloge", "Louange, paroles qui vantent quelqu'un."],
  [["conciliant"], "conciliant", "Qui cherche l'entente."],
  [["préjudice"], "préjudice", "Tort causé à quelqu'un."],
  [["querelleur"], "querelleur", "Qui cherche la dispute."],
  [["dissimulé"], "dissimulé", "Caché."],
  [["sourate"], "sourate", "Chapitre du Coran."],
  [["pèlerinage"], "pèlerinage", "Voyage à La Mecque pour en accomplir les rites."],
  [["contrepartie"], "contrepartie", "Ce que l'on donne en échange."],
  [["ici-bas"], "ici-bas", "Dans ce monde, sur terre."],
  [["écume"], "écume", "Mousse blanche à la surface de l'eau."],
  [["compagnons"], "compagnons", "Ceux qui ont vécu auprès du Prophète ﷺ et cru en lui."],
  [["invocation"], "invocation", "Prière de demande adressée à Allah."],
  [["invétéré"], "invétéré", "Ancré depuis longtemps, difficile à changer."],
];

const ENTRIES = RAW.map(([pats, label, def]) => ({ re: new RegExp(`^(?:${pats.join("|")})$`, "iu"), label, def }));
const WORD = /[\p{L}’'-]+/gu;

export interface Piece { text: string; term?: { label: string; def: string } }

export function glossify(text: string): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of text.matchAll(WORD)) {
    const raw = m[0];
    const word = raw.replace(/^['’-]+|['’-]+$/g, "");
    const hit = ENTRIES.find((e) => e.re.test(word));
    if (!hit) continue;
    const start = (m.index ?? 0) + raw.indexOf(word);
    if (start > last) out.push({ text: text.slice(last, start) });
    out.push({ text: word, term: { label: hit.label, def: hit.def } });
    last = start + word.length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
