# Aurélien Freydiger — site vitrine

Site vitrine responsive en Next.js pour un cabinet de podologie / pédicurie.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Déployer sur Vercel

1. Décompresser le projet.
2. Envoyer le dossier sur un dépôt GitHub.
3. Sur https://vercel.com, cliquer sur **Add New → Project**.
4. Importer le dépôt GitHub.
5. Vercel détecte automatiquement Next.js : cliquer sur **Deploy**.

## Personnalisation indispensable avant mise en ligne

Dans `app/page.tsx`, remplacer les informations de démonstration :
- `contact@votre-cabinet.fr` par l'adresse e-mail réelle.
- `tel:+33000000000` et le libellé téléphone par le numéro réel.
- `Adresse à compléter` par l'adresse du cabinet.
- Ajouter les horaires réels et, si souhaité, un lien Doctolib / plateforme de réservation.
- Vérifier les prestations réellement proposées avant publication.

Les photographies de démonstration sont chargées depuis Unsplash. Pour une mise en production, il est préférable d'utiliser des photos du cabinet avec les droits nécessaires.

## À noter

Le formulaire de contact est volontairement remplacé par un lien e-mail (aucun service d'envoi n'est configuré). Les pages et mentions légales doivent être complétées avec les informations professionnelles exactes avant publication.
