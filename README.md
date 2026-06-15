# KFA AWS Portfolio

Portfolio AWS bilingue Français / Anglais, prêt pour production avec React + Vite + SCSS.

## Contact

studigit10@gmail.com

## Installation

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
```

Le dossier de production sera généré dans `dist/`.

## Déploiement S3

```bash
aws s3 sync dist/ s3://www.KFAconsulting.de --delete
aws cloudfront create-invalidation --distribution-id TON_ID_CLOUDFRONT --paths "/*"
```

## Page

La page portfolio est disponible à la racine de ce mini-projet. Pour l’intégrer dans ton site existant, copie `src/pages/Portfolio.jsx` et `src/styles.scss`, puis ajoute la route `/portfolio` dans ton `App.jsx`.
