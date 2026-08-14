# Guide vidéo → cash — site de collecte de candidatures

Site pour présenter le livre **« Gagner de l'argent en regardant des vidéos »**
et récupérer les candidatures (nom + email) des personnes intéressées, avec
le détail de l'appareil utilisé (mobile / tablette / ordinateur), le
navigateur, le système et l'adresse IP — pour t'aider à filtrer.

## Ce que fait le site

- Page de présentation complète du livre (contenu, étapes, témoignages, FAQ)
- Formulaire nom + email
- À chaque candidature, tu reçois un **email récapitulatif** avec :
  nom, email, type d'appareil, navigateur, système, adresse IP, provenance
- Section "d'autres livres à venir"
- Tout le contenu (titre, description, témoignages, prochains livres...) est
  modifiable dans un seul fichier : `lib/config.ts` — pratique pour réutiliser
  ce site pour un futur livre

## 1. Installer le projet en local (optionnel, pour tester avant de publier)

Il te faut [Node.js](https://nodejs.org) (version 18 ou plus) installé sur ton
ordinateur.

```bash
npm install
npm run dev
```

Le site sera visible sur http://localhost:3000

## 2. Configurer l'envoi d'email (Resend — gratuit)

Le site utilise [Resend](https://resend.com) pour t'envoyer un email à chaque
candidature. Sans cette étape, le formulaire fonctionne quand même (les
candidatures sont visibles dans les logs Vercel), mais tu ne recevras pas
d'email automatique.

1. Crée un compte gratuit sur https://resend.com (aucune carte bancaire requise)
2. Dans le tableau de bord, va dans **API Keys** → **Create API Key**
3. Copie la clé générée (elle commence par `re_...`)
4. Garde cette clé de côté, tu vas l'ajouter dans Vercel à l'étape 4

Par défaut, les emails partent de l'adresse `onboarding@resend.dev` — cela
fonctionne sans configuration supplémentaire, tant que tu envoies vers ta
propre adresse email. (Si tu veux plus tard envoyer depuis ton propre nom de
domaine, tu pourras le vérifier dans Resend et renseigner `FROM_EMAIL`.)

## 3. Déployer sur Vercel

1. Crée un compte sur https://vercel.com si tu n'en as pas
2. Mets ce projet sur GitHub (crée un nouveau repository et pousse ces fichiers dedans)
   — ou utilise directement `vercel` en ligne de commande depuis ce dossier :
   ```bash
   npm i -g vercel
   vercel
   ```
3. Si tu passes par le site Vercel : clique sur **Add New → Project**, choisis
   ton repository GitHub, puis clique sur **Deploy**

## 4. Ajouter les variables d'environnement dans Vercel

Une fois le projet créé sur Vercel :

1. Va dans **Settings → Environment Variables**
2. Ajoute :
   - `OWNER_EMAIL` → ton adresse email (celle qui recevra les candidatures)
   - `RESEND_API_KEY` → la clé copiée à l'étape 2
3. Clique sur **Save**, puis va dans l'onglet **Deployments** et relance un
   déploiement (**Redeploy**) pour que les variables soient prises en compte

C'est tout — ton site est en ligne et chaque candidature t'enverra un email.

## 5. Adapter le site à un autre livre plus tard

Tout le contenu du site (titre, description, ce que contient le PDF, les
témoignages, la FAQ, les prochains livres...) se trouve dans un seul fichier :

```
lib/config.ts
```

Modifie les valeurs de cet objet et le site entier se met à jour
automatiquement, sans toucher au reste du code.

## Où voir les candidatures reçues

- **Par email** : à chaque candidature validée par le formulaire, si
  `RESEND_API_KEY` est configuré
- **Dans les logs Vercel** : va dans ton projet Vercel → onglet **Logs**,
  chaque candidature y est enregistrée avec toutes ses informations, même
  sans email configuré

## Note sur l'envoi du PDF

Ce site ne fait que **collecter** les candidatures — il ne stocke pas et
n'envoie pas automatiquement le PDF. Une fois que tu as reçu l'email et
vérifié que la personne est éligible, tu lui envoies le PDF manuellement par
email, comme prévu.
