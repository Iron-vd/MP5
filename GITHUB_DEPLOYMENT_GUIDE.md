# Guide de déploiement sur GitHub - MP5

## Option 1: Utiliser GitHub Desktop (Recommandé - Plus facile)

### Étapes:
1. **Télécharger GitHub Desktop**: https://desktop.github.com
2. **Installer et se connecter** avec votre compte GitHub
3. **Créer un nouveau repository**:
   - File → New Repository
   - Name: `MP5`
   - Local path: `c:\Users\fauzl\Music\dev\cabinet-de-pm5`
4. **Publier le repository**:
   - Cliquer sur "Publish repository"
   - Définir comme public ou privé
   - Cliquer "Publish Repository"

---

## Option 2: Utiliser Git en ligne de commande

### Étapes:
1. **Installer Git**: https://git-scm.com/download/win
2. **Ouvrir PowerShell ou CMD dans le dossier du projet**
3. **Exécuter les commandes suivantes**:

```bash
git config user.name "Votre Nom"
git config user.email "votre.email@example.com"
git init
git add .
git commit -m "Initial commit: MP5 - Cabinet PM5 Application"
git branch -M main
git remote add origin https://github.com/VotreNom/MP5.git
git push -u origin main
```

**Note**: Remplacez `VotreNom` par votre nom d'utilisateur GitHub

---

## Option 2bis: Déploiement GitHub Pages automatisé avec GitHub Actions

Si vous souhaitez que l'app soit publiée automatiquement après chaque `git push`, utilisez un workflow GitHub Actions.

1. Créez un dépôt GitHub vide : `https://github.com/new`
2. Ajoutez le remote et poussez la branche locale :

```bash
git remote add origin https://github.com/VotreNom/MP5.git
git branch -M main
git push -u origin main
```

3. Assurez-vous que le fichier `.github/workflows/deploy.yml` est présent dans le projet.
4. Dans les paramètres GitHub du dépôt, allez dans `Settings → Pages` et choisissez `gh-pages` comme branche de publication.
5. Après le push, le workflow construira l'application et publiera le dossier `dist` sur la branche `gh-pages`.

Le site sera ensuite accessible à l'URL :

- `https://VotreNom.github.io/MP5/`

---

## Option 3: Utiliser GitHub Web (Plus lent)

1. **Créer un nouveau repository** sur https://github.com/new
2. **Uploader les fichiers manuellement** via l'interface web
3. Cliquer "Add file" → "Upload files"

---

## Contenu du projet MP5:

### Structure:
- **Frontend React + TypeScript** avec Tailwind CSS
- **Vite** comme build tool
- **Express.js** pour le backend (optionnel)
- **Mock data** pour le développement local
- **Responsive design** pour desktop et mobile

### Dépendances principales:
- React 19
- TypeScript 5.8
- Tailwind CSS 4
- Lucide React (icons)
- Motion (animations)

### Scripts disponibles:
```bash
npm run dev      # Démarrer le serveur développement (port 3000)
npm run build    # Build pour la production
npm run preview  # Prévisualiser la build de production
npm run clean    # Nettoyer les fichiers générés
npm run lint     # Vérifier le TypeScript
```

---

## Après le déploiement:

✅ Votre app MP5 sera accessible sur: `https://github.com/VotreNom/MP5`

Pour deployer en production:
- **Vercel**: https://vercel.com/new (recommandé pour React/Vite)
- **Netlify**: https://netlify.com
- **GitHub Pages**: Activer dans Settings → Pages

---

**Questions?** Consultez la documentation officielle:
- GitHub Docs: https://docs.github.com
- Git Documentation: https://git-scm.com/doc
