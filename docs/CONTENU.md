# Relecture du contenu religieux

Avant diffusion, une personne compétente doit vérifier, pour **chaque** hadith de `src/content/hadiths.ts` :

1. le **texte arabe** (et ses voyelles) face au recueil ;
2. la **traduction française** (fidélité au sens) ;
3. le **recueil et le numéro** (numérotation sunnah.com) ;
4. le **degré d'authenticité** et son attribution ;
5. que les **explications** restent des commentaires et ne sont pas présentées comme des paroles du Prophète ﷺ.

## Points à vérifier en priorité
- *Le sourire est une aumône* (Tirmidhi 1956) et *Remercier les gens* (Abu Dawud 4811 / Tirmidhi 1954) : formulation des degrés (« ḥasan », « ṣaḥīḥ ») et de leurs auteurs.
- Références secondaires indiquées « formulation proche » (Muslim 45 ; Muslim 783).
- *Dire du bien ou se taire* : extrait d'un hadith plus long (Bukhari 6018).
- *Deux paroles légères* : Bukhari 6406 et 7563 ; mention « également rapporté par Muslim » sans numéro.
- *Le musulman épargne les autres* : Bukhari 10 ; mention « également rapporté par Muslim » sans numéro.
- Versets : traductions du **sens**, à comparer à une édition de référence.
- Les « bonnes actions du jour » sont des suggestions pratiques, non des textes sourcés.

Le contenu de départ est volontairement petit : mieux vaut peu de contenus vérifiés que beaucoup d'incertains.

## Relecture des sources (vérification automatisée)

`scripts/check-sources.ts` compare chaque texte arabe et chaque référence aux recueils ouverts
(jeu de données fawazahmed0/hadith-api : Bukhari, Muslim, Abu Dawud, Tirmidhi) et à sunnah.com.

- **Confirmés par numéro et texte** : Bukhari 10, 13, 69, 5027, 6018, 6114, 6406 ; Abu Dawud 2201, 4811 ; Tirmidhi 1956.
- **Confirmés par le texte** (la numérotation Muslim du jeu de données diffère de sunnah.com) : Muslim 47, 55, 1907, 2609, 783b, 45.
- **Variantes déclarées** dans une note de la référence : Bukhari 1, Muslim 1907, Muslim 45, Bukhari 6465, Tirmidhi 1954.
- **Corrigé** : formulation arabe (hadith 1 et « actes réguliers »), ordre des formules (6406), grades et notes (sourire, remerciement), référence Muslim non confirmée supprimée.

**Reste à faire par une personne compétente** (non vérifiable par machine) : vocalisation (tashkīl) de l'arabe,
traductions françaises, explications, versets et invocations de `daily.ts`, numéros Muslim restants sur sunnah.com.
Tout reste en statut « pending » tant qu'un relecteur n'a pas validé les 4 contrôles.

## Mode hors ligne

Service worker (`public/sw.js`) : pages et ressources mises en cache après la première visite ; progression
enregistrée localement puis synchronisée au retour du réseau. Testé : pages principales accessibles hors ligne.
