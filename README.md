# NOUR – نور · Un hadith par jour

Petit compagnon spirituel numérique : chaque jour, découvrir un hadith authentique du Prophète Muhammad ﷺ, le comprendre, le mémoriser grâce à la **répétition espacée**, et chercher à l'appliquer.

**Stack** : Next.js 15 (export statique) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth + PostgreSQL + RLS).

---

## ⚠️ À lire d'abord — ce qui est réel, ce qui reste à faire

| Sujet | État |
|---|---|
| Application complète (10 pages, quiz de 15 questions, 7 jeux, révisions espacées, statistiques, favoris, bibliothèque, mode sombre, carte à partager, audio) | ✅ fonctionnelle, testée dans un navigateur (mobile) |
| Sauvegarde automatique | ✅ **mode local** (navigateur) opérationnel · ✅ **mode cloud** (Supabase) implémenté |
| **Base de données Supabase** | ⚠️ **Non connectée par défaut** : aucun projet Supabase n'est fourni. Le schéma SQL et les règles RLS sont prêts et ont été **testés sur PostgreSQL 16**, mais la liaison *client ↔ projet Supabase réel* (inscription, synchronisation) **n'a pas pu être testée de bout en bout** ici (pas d'accès au service). À valider à la première configuration. |
| Notifications | ✅ rappels locaux (quand NOUR est ouvert/installé) · ⚠️ **Web Push serveur non inclus** : l'abonnement est enregistré (table `push_subscriptions`) mais aucun serveur n'envoie les notifications |
| Aide IA à la rédaction (questions/résumés) | ❌ non intégrée (nécessiterait une clé API). Le workflow *brouillon → vérification → publié* est prêt pour l'accueillir. |
| **Contenu religieux** | ⚠️ 12 hadiths très connus + 16 rappels, rédigés avec soin **mais à faire relire et valider par une personne compétente avant toute diffusion** (texte arabe et voyelles, traduction, numéros, degrés). Voir `docs/CONTENU.md`. |

## Démarrage rapide (mode local, sans Supabase)

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # logique (répétition espacée, quiz, jeux)
npm run validate:content
npm run build        # génère le site statique dans out/
```

## Activer les comptes et la synchronisation (Supabase)

1. Crée un projet sur supabase.com.
2. **SQL Editor** → colle et exécute `supabase/migrations/0001_schema.sql`, puis (optionnel) `supabase/seed.sql` (hadiths insérés en statut *pending*).
3. **Authentication → URL configuration** : ajoute l'URL du site (et `http://localhost:3000`). Choisis si la confirmation d'e-mail est requise.
4. Copie `.env.example` en `.env.local` et renseigne `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (clé *anon* publique : la sécurité repose sur les RLS, jamais sur le secret de cette clé).
5. **Premier administrateur** : crée un compte dans l'app, puis dans le SQL Editor :
   ```sql
   update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'toi@example.com');
   ```
6. Connecte-toi → page **Administration** : relis, coche les 4 vérifications, publie. Tant qu'aucun hadith n'est publié en base, l'app utilise le contenu de départ embarqué.

### Sécurité (vérifiée sur PostgreSQL 16)
- Chaque utilisateur ne lit/écrit **que ses lignes** (RLS `user_id = auth.uid()`), y compris résultats, réponses, favoris, révisions.
- Contenus : lisibles par tous **uniquement s'ils sont publiés** (et la date programmée atteinte) ; écriture réservée aux admins.
- Un trigger **refuse la publication** sans les 4 vérifications et sans relecteur.
- Impossible de s'attribuer le rôle admin.

## Déploiement
Le site est un **export statique** (`out/`) : GitHub Pages, Vercel, Netlify, Cloudflare Pages…
- Workflow GitHub Pages fourni : `.github/workflows/pages.yml` (**déclenchement manuel**). Active d'abord Pages (Settings → Pages → Source : GitHub Actions) et ajoute les variables/secrets `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Notifications Web Push (optionnel, à compléter)
Génère des clés VAPID (`npx web-push generate-vapid-keys`), mets la clé publique dans `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, puis crée un job serveur (Supabase Edge Function + cron) qui lit `push_subscriptions` et envoie les messages bienveillants à l'heure choisie. Ce serveur n'est **pas** fourni.

## Architecture
```
src/content/      hadiths + rappels de départ (source de vérité tant que la base est vide)
src/lib/quiz.ts   génération des 15 questions depuis chaque hadith (déterministe)
src/lib/srs.ts    répétition espacée (J+1, 4, 7, 14, 30 · adaptatif) et règle « mémorisé »
src/lib/games.ts  7 jeux de la salle de mémorisation
src/lib/store.tsx état, auth, sauvegarde automatique (diff → Supabase, copie locale)
src/lib/storage/  adaptateurs local / Supabase
supabase/         schéma SQL + RLS, seed généré
scripts/          validation du contenu, tests de logique, génération du seed
```
**Mémorisation vs quiz** : un hadith n'est « mémorisé » qu'après ≥ 3 révisions réussies sur des jours différents et un intervalle atteint ≥ 14 jours. Les statistiques distinguent « réussite aux quiz » et « mémorisation ».

## Ajouter du contenu
Via l'interface **Administration** (base), ou en éditant `src/content/hadiths.ts` puis `npm run validate:content` et `npm run seed:sql`.

## Fiabilité religieuse
Aucun contenu n'est publié automatiquement. Les explications sont des commentaires pédagogiques, jamais des paroles du Prophète ﷺ. Voir `docs/CONTENU.md`.
