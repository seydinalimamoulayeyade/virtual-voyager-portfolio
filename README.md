# Portfolio — Seydina Limamou Laye Yade

Portfolio bilingue (FR / EN) de **Seydina Limamou Laye Yade**, Cloud & DevOps Engineer à Dakar. Style « Control plane » : une console d'observabilité sombre, alignée sur le profil GitHub.

[Voir le portfolio en production](https://virtual-voyager-portfolio.vercel.app/)

[![Aperçu Open Graph du portfolio](https://virtual-voyager-portfolio.vercel.app/opengraph-image)](https://virtual-voyager-portfolio.vercel.app/)

## Stack

- Next.js 16 — App Router
- React 19 + TypeScript
- Tailwind CSS 4
- Déploiement Vercel

## Fonctionnalités

- Site bilingue `/fr` et `/en` ; la racine redirige selon la langue du navigateur
- Parcours présenté comme un pipeline GitHub Actions (`career.yml`)
- Offres freelance, catalogue des études de cas, parcours, articles Medium, contact
- Études de cas détaillées avec schéma d'architecture (JustifAI)
- CV français téléchargeable au format PDF
- SEO : `hreflang`, URL canoniques, sitemap bilingue, Open Graph dynamique

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez `http://localhost:3000`. Pour une validation complète :

```bash
npm run lint
npm run typecheck
npm run build
```

## Configuration

Copiez `.env.example` vers `.env.local`, puis renseignez l'URL publique :

```env
NEXT_PUBLIC_SITE_URL=https://votre-domaine.example
```

## Déploiement Vercel

1. Importez le dépôt dans Vercel.
2. Ajoutez `NEXT_PUBLIC_SITE_URL` aux variables d'environnement.
3. Déployez avec les réglages Next.js détectés automatiquement.

Aucun secret applicatif n'est requis. Ne commitez jamais `.env.local`.

## Modifier le contenu

| Contenu | Fichier |
| --- | --- |
| Textes de l'accueil (FR, référence) | `app/[lang]/dictionaries/fr.ts` |
| Textes de l'accueil (EN, mêmes clés imposées par TypeScript) | `app/[lang]/dictionaries/en.ts` |
| Étapes du pipeline `career.yml` | clé `pipeline` des dictionnaires |
| Études de cas | `app/[lang]/case-studies/content/` (un fichier par étude, FR + EN) |
| Couleurs et polices | `app/[lang]/control-plane.css` |

Pour ajouter une étude de cas : créez `content/<slug>.ts` avec ses versions `fr` et `en`, puis déclarez-la dans `content/index.ts`. Sa page et son lien depuis le catalogue sont générés automatiquement.

## Licence

MIT — voir [LICENSE](./LICENSE).

## Topics GitHub suggérés

`portfolio`, `nextjs`, `typescript`, `tailwindcss`, `devops`, `cloud`, `aws`, `terraform`, `vercel`, `senegal`
