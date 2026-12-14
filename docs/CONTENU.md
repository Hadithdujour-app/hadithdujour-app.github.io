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

## Corpus de 202 hadiths (import depuis les recueils ouverts)

- **12 hadiths d'origine** (`src/content/hadiths.ts`) : textes arabes, références et degrés relus contre les recueils (voir plus haut).
- **190 hadiths importés** (`src/content/batches/b01…b09.ts`) : Bukhari (numérotation identique à sunnah.com), Tirmidhi et Abu Dawud (numéros et degrés d'Albani relevés dans le jeu de données ouvert fawazahmed0/hadith-api). Muslim n'est pas utilisé pour les nouveaux hadiths (numérotation du jeu de données différente de sunnah.com).
- **Pipeline** : `scripts/extract-sources.ts` extrait le *matn* arabe (sans la chaîne de transmission) et le degré depuis les JSON ouverts et écrit `src/content/arabic.gen.ts` ; `src/content/build.ts` assemble chaque fiche à partir d'un format compact.
- **Ce qui est vérifié automatiquement** : texte arabe et degré proviennent du jeu de données (aucun texte arabe n'est écrit à la main) ; `npm run validate:content` contrôle la structure (15 questions, vocabulaire présent dans la traduction, etc.).
- **Ce qui n'est PAS vérifié automatiquement** : les traductions françaises, explications, leçons, exemples et quiz de ces 190 fiches sont rédigés pour l'application et restent au statut `pending`. Ils doivent être relus par une personne compétente avant toute diffusion large. Les traductions ont été confrontées au texte arabe et à la traduction anglaise du jeu de données, sans garantie d'exhaustivité.
- **Limites connues** : pas de translittération pour les hadiths importés (le bloc est masqué quand elle est vide) ; vocalisation (tashkīl) telle que fournie par le jeu de données ; quiz plus génériques que ceux des 12 hadiths d'origine.
- **Rotation quotidienne** : `hadithOfDay` choisit le hadith selon la date locale (changement à minuit, heure de l'appareil). L'ordre est dispersé de façon déterministe pour varier les thèmes d'un jour à l'autre. Avec 202 hadiths, le cycle dure 202 jours.
- **Interface** : l'application est pensée pour le téléphone (colonne unique, navigation basse). Ouverte au-delà de minuit, elle bascule d'elle-même sur le nouveau hadith et les nouvelles questions (minuteur + retour au premier plan).

## Mise à jour : 423 hadiths, Supabase, Ressources, quiz « Bases de l'islam »

- **Corpus** : 423 hadiths (12 d'origine + lots `b01…b16`). Même règle : arabe et degré issus du jeu de données ouvert ; traductions, explications et quiz rédigés pour l'application, **non relus**. Pour les hadiths Tirmidhi/Abu Dawud importés, le narrateur est « Un compagnon du Prophète ﷺ (voir la chaîne dans le recueil) » quand il n'a pas été vérifié.
- **Base Supabase** : projet `nour` (schéma, RLS, déclencheur de publication). Le bouton « Importer les hadiths dans la base » (Administration) insère les hadiths manquants en statut `pending` ; la publication exige les 4 contrôles et un relecteur.
- **Liens de vérification** : chaque référence a un lien « vérifier ↗ » vers sunnah.com. La page « Ressources » liste des sites gratuits (adresses saisies de mémoire : à contrôler).
- **Quiz « Bases de l'islam »** (`/bases`, données dans `src/content/basics.ts`) : 51 questions sur trois niveaux (Débutant, Intermédiaire, Avancé) : piliers, foi, prière, Coran, prophètes, Paradis et Enfer (portes, noms), histoire, calendrier. Chaque question est confirmée dans le Coran (quran.com) ou un hadith de HadeethEnc, indiqué après la réponse ; les questions non confirmées ont été retirées. Formulation à relire par une personne de science. Meilleurs scores enregistrés localement sur l'appareil.

## Politique « sources ultra fiables » (vérification croisée)

Seuls sont affichés les hadiths **retrouvés dans l'Encyclopédie du Hadith (hadeethenc.com)** : texte arabe identique (100 %), recueil cité dans l'attribution et degré concordant. Liste : `src/content/verified.gen.ts` (33 hadiths : deux doublons retirés après audit — b-5027 = apprendre-et-enseigner-le-coran, b-4523 = b-2457).
Les autres hadiths (≈ 400) restent dans le dépôt (`ALL_HADITHS`) mais sont **exclus de l'application** tant qu'ils ne sont pas vérifiés sur une source de référence. sunnah.com n'a pas pu être interrogé automatiquement (protection anti-robot) : les liens « vérifier ↗ » restent à utiliser à la main.
Les traductions, explications et quiz restent rédigés par l'équipe NOUR (non relus).

**Filtre « les plus solides » (dernière version)** : 33 hadiths conservés = texte arabe identique à 100 % à HadeethEnc, recueil Bukhari/Muslim cité par l'Encyclopédie, degré « authentique » concordant. Pour 27 d'entre eux (Bukhari), la **traduction française, le transmetteur, le commentaire et la leçon viennent de l'Encyclopédie** (`src/content/he.gen.ts`) ; les 8 hadiths d'origine gardent leur traduction relue. Restent rédigés par NOUR et non relus : l'accroche, l'exemple, la réflexion et les questions de quiz.

## Section « Érudition »
Remplace l'onglet « Hadith » (le hadith du jour reste sur l'accueil). Regroupe :
- **Les bases de l'islam** (`/bases`, 51 questions, 3 niveaux) ;
- **Le Coran par thèmes** (`/erudition/coran`, 55 questions : argent, amour, liberté, famille, Paradis, Enfer, savoir et patience).
Chaque question du Coran s'appuie sur un verset dont l'arabe (textUthmani) et la traduction Hamidullah viennent de quran.com (`src/content/coran-verses.gen.ts`, notes de bas de page retirées) ; la bonne réponse est lue directement dans le verset. Le niveau 1 affiche le verset avant la question, le niveau 2 après. Les formulations et les mauvaises réponses sont de l'équipe : à faire relire par une personne de science.

## Lexique (mots difficiles)
`src/lib/glossary.ts` : ~90 mots du français (usuraire, gaspiller, débiteur, exhortation…) soulignés en pointillés dans la traduction des hadiths et des versets ; un appui affiche une définition d'une ligne (composant `Glossed`). Ce sont des définitions de vocabulaire, pas des explications religieuses. Pour ajouter un mot : une ligne dans `RAW`.

## Exercices « en français » ou « en phonétique »
L'élève choisit (profil, révisions, questions du jour) : exercices sur la traduction française, ou sur la phonétique (translittération de l'arabe). En phonétique, les trous à compléter, la reconstitution de phrase et les mots à écrire portent sur la translittération. Les 8 hadiths d'origine ont une translittération rédigée à la main ; pour les autres elle est générée automatiquement par `src/lib/phonetic.ts` à partir du texte arabe vocalisé (indiqué à l'élève, non relu par une personne de science). Les réponses écrites sont comparées de façon tolérante (accents, voyelles finales, lettres doublées) et l'écriture en lettres arabes est acceptée.

## Audit (2 agents) — corrections appliquées
- Page « À propos » : ne prétend plus à une relecture humaine ; précise que traductions maison, explications, leçons, exemples et questions ne sont pas relus par une personne de science.
- « Les actes valent par les intentions » : retrait des notes de références non sourcées (Abu Dawud 2201, « version plus courte… ») et de l'anecdote d'occasion de révélation ; le texte arabe affiché suit la fiche HadeethEnc 4560 (formulations proches réunies).
- Doublons retirés (33 hadiths distincts). Lexique : définitions d'« usure » et « péché » rendues neutres.
- Translittération automatique : règles corrigées (alif muet, illā, alladhī, rajulan, wa-n-, wa-ḥtisāban, qur'ān, dhālika, Allāhumma). Reste imparfaite (élision de l'article après voyelle, assimilations) : à faire relire.
- Quiz Bases : 3 énoncés reformulés. Menu « Plus » : fermeture par Échap.
