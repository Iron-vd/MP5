# MP5 - Cabinet PM5 Application

> Une application web moderne pour la gestion de cabinet de coaching et consulting

## 🎯 À propos

MP5 est une application React/TypeScript conçue pour faciliter la gestion d'un cabinet de PM (Project Management/Personal Management) avec des fonctionnalités complètes pour les administrateurs et les membres.

### ✨ Fonctionnalités principales

- **Dashboard Admin**: Vue d'ensemble des statistiques et gestion générale
- **Gestion des Membres**: Créer, modifier, consulter les profils
- **Calendrier Editorial**: Planification et suivi des publications
- **Feed Social**: Partage de publications et interactions
- **Chambre Privée**: Espace personnalisé avec objectifs et accomplissements
- **System d'Authentification**: Inscription et connexion sécurisées
- **Architecture Modulaire**: Code organisé et maintenable

## 🚀 Démarrage rapide

### Prérequis

- **Node.js** 18.0+ ([télécharger](https://nodejs.org))
- **npm** 9.0+ (inclus avec Node.js)

### Installation

1. **Cloner le repository** (une fois sur GitHub)
   ```bash
   git clone https://github.com/VotreNom/MP5.git
   cd MP5
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   ```

L'app sera accessible sur: **http://localhost:3000**

## 📦 Scripts disponibles

```bash
npm run dev       # Démarrer le serveur développement (port 3000)
npm run build     # Build pour la production
npm run preview   # Prévisualiser la build de production
npm run lint      # Vérifier les erreurs TypeScript
npm run clean     # Nettoyer les fichiers générés
```

## 🛠️ Stack technologique

| Technologie | Version | Purpose |
|-------------|---------|---------|
| React | 19.0.1 | UI Framework |
| TypeScript | 5.8.2 | Type Safety |
| Vite | 6.2.3 | Build Tool |
| Tailwind CSS | 4.1.14 | Styling |
| Lucide React | 0.546 | Icons |
| Motion | 12.23.24 | Animations |
| Express.js | 4.21.2 | Backend (optionnel) |

## 📁 Structure du projet

```
cabinet-de-pm5/
├── src/
│   ├── app/                 # Routes et layouts
│   │   ├── (admin)/        # Pages admin
│   │   ├── (auth)/         # Pages authentification
│   │   ├── (membre)/       # Pages membre
│   │   └── (public)/       # Pages publiques
│   ├── components/          # Composants React réutilisables
│   ├── lib/                # Utilitaires (api, auth, socket, utils)
│   ├── validations/        # Schémas de validation
│   ├── types.ts            # Types TypeScript globaux
│   └── main.tsx            # Point d'entrée
├── mocks/                  # Données de test
├── public/                 # Ressources statiques
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## 🔧 Configuration

### Variables d'environnement

Créer un fichier `.env.local` si nécessaire:
```env
# Votre configuration ici
```

## 📝 Développement

### Conventions de code

- **TypeScript strict**: Types explicites obligatoires
- **Composants fonctionnels**: Utiliser les hooks React
- **Tailwind CSS**: Pour tous les styles
- **Structure claire**: Dossiers organisés par domaine

### Ajouter une nouvelle page

1. Créer le dossier dans `src/app/`
2. Ajouter `page.tsx` 
3. Ajouter `layout.tsx` si nécessaire (pour les groupes de routes)

## 🚀 Déploiement

### Sur Vercel (Recommandé)
```bash
npm install -g vercel
vercel
```

### Sur Netlify
1. Connecter le repository GitHub
2. Build command: `npm run build`
3. Publish directory: `dist`

### Sur GitHub Pages
Configurer le repository pour héberger les static files depuis `dist/`

## 🐛 Dépannage

**Le port 3000 est déjà utilisé?**
```bash
npm run dev -- --port 3001
```

**Erreurs TypeScript?**
```bash
npm run lint
```

**Nettoyer et réinstaller?**
```bash
npm run clean && rm -rf node_modules && npm install
```

## 📄 Licence

Ce projet est privé. Consultez les paramètres de votre repository GitHub.

## 👤 Auteur

Développé avec ❤️

---

**Voir aussi**: [Guide de déploiement GitHub](GITHUB_DEPLOYMENT_GUIDE.md)
