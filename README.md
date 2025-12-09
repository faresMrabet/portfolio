# 🚀 Portfolio Angular Professionnel

Portfolio moderne et responsive développé avec Angular, intégrant automatiquement les projets depuis l'API GitHub.

## ✨ Fonctionnalités

- 🎨 **Design moderne et responsive** - Interface élégante avec SCSS
- 🔄 **Intégration API GitHub** - Récupération automatique des projets publics
- 🏷️ **Catégorisation automatique** - Classification intelligente des projets (Flutter, Angular, Java, C++, Node.js, Python)
- 🎛️ **Filtrage dynamique** - Système de filtres avec compteurs par catégorie
- 📱 **Mobile-first** - Navigation responsive avec menu hamburger
- 🎯 **Architecture propre** - Organisation modulaire suivant les best practices Angular
- ⚡ **Performance optimisée** - Chargement rapide et expérience fluide
- 🎭 **Animations fluides** - Transitions et effets visuels modernes

## 🛠️ Technologies utilisées

- **Angular 16** - Framework frontend
- **TypeScript** - Langage de programmation
- **SCSS** - Préprocesseur CSS
- **RxJS** - Programmation réactive
- **GitHub API** - Récupération des données de projets

## 📁 Structure du projet

```
src/
├── app/
│   ├── core/
│   │   ├── models/          # Modèles TypeScript
│   │   │   └── project.model.ts
│   │   └── services/        # Services (API, logique métier)
│   │       └── github.service.ts
│   ├── components/          # Composants réutilisables
│   │   ├── navbar/
│   │   └── project-card/
│   ├── pages/              # Pages de l'application
│   │   ├── home/
│   │   ├── projects/
│   │   └── project-detail/
│   ├── app-routing.module.ts
│   └── app.module.ts
└── styles.scss             # Styles globaux
```

## 🚀 Installation et démarrage

### Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Angular CLI

### Installation

1. Cloner le repository
```bash
git clone <votre-repo>
cd portfolio-app
```

2. Installer les dépendances
```bash
npm install
```

3. **Configuration importante** : Modifier le nom d'utilisateur GitHub

Ouvrir `src/app/core/services/github.service.ts` et remplacer :
```typescript
private readonly username = 'faresMrabet'; // Remplacer par votre username
```

**Note importante** : Le header GitHub suivant est obligatoire pour récupérer les topics :
```typescript
private readonly headers = new HttpHeaders({
  'Accept': 'application/vnd.github.mercy-preview+json'
});
```
Ne pas supprimer ce header, il est nécessaire pour la catégorisation automatique !

4. Lancer l'application
```bash
ng serve
```

5. Ouvrir le navigateur sur `http://localhost:4200`

## 🔧 Configuration

### Personnalisation du service GitHub

Dans `src/app/core/services/github.service.ts`, vous pouvez :
- Modifier le nombre de projets récupérés (paramètre `per_page`)
- Ajuster les filtres de projets
- Personnaliser le mapping des données

### Personnalisation des styles

Les couleurs principales sont définies dans les fichiers SCSS :
- Gradient principal : `#667eea` → `#764ba2`
- Modifier dans chaque composant selon vos préférences

## 📦 Build de production

```bash
ng build --configuration production
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

## 🌐 Déploiement

### GitHub Pages

```bash
ng build --configuration production --base-href "/nom-du-repo/"
```

### Netlify / Vercel

1. Connecter votre repository
2. Configuration de build :
   - Build command: `ng build --configuration production`
   - Publish directory: `dist/portfolio-app`

## 📝 Fonctionnalités détaillées

### Page d'accueil
- Section hero avec présentation
- Liens vers projets et GitHub
- Design moderne avec gradient

### Page projets
- **Filtres de catégories** avec icônes et compteurs
  - 📦 Tous les projets
  - 📱 Flutter / Mobile
  - 🌐 Angular / Web
  - ☕ Java
  - ⚙️ C++
  - 🟢 Node.js / Backend
  - 🐍 Python
  - 🔧 Autres
- **Grille responsive** de cartes de projets
- **Badge de catégorie** sur chaque carte
- Affichage des statistiques (stars, forks)
- Technologies utilisées
- Liens GitHub et démo

### Catégorisation automatique
Le système analyse automatiquement chaque projet selon :
- **Langage principal** (`language` de l'API GitHub)
- **Topics GitHub** (`topics` array)

Exemples :
- Projet avec `language: "Dart"` → Flutter / Mobile
- Projet avec `language: "TypeScript"` + `topics: ["angular"]` → Angular / Web
- Projet avec `language: "Java"` → Java
- Projet avec `language: "JavaScript"` + `topics: ["nodejs"]` → Node.js / Backend

### Page détail projet
- Informations complètes du projet
- Description détaillée
- Liste des technologies
- Dates de création et mise à jour
- Liens directs vers GitHub et démo

### Navigation
- Barre de navigation sticky
- Menu hamburger responsive
- Liens actifs avec routerLinkActive

## 🎨 Personnalisation

### Modifier les informations personnelles

1. **Page d'accueil** : `src/app/pages/home/home.component.html`
2. **Liens GitHub** : Remplacer `YOUR_USERNAME` par votre username
3. **Titre du portfolio** : Modifier dans la navbar

### Ajouter des sections

Créer de nouveaux composants :
```bash
ng generate component pages/about --skip-tests
```

Ajouter la route dans `app-routing.module.ts`

## 🐛 Résolution de problèmes

### Erreur "Projet non trouvé"
- Vérifier que le username GitHub est correct
- Vérifier que les repositories sont publics
- Vérifier la connexion internet

### Problèmes de CORS
L'API GitHub ne devrait pas avoir de problèmes CORS, mais si nécessaire, utiliser un proxy.

## 📄 Licence

Ce projet est libre d'utilisation pour votre portfolio personnel.

## 📚 Documentation complète

- **[FEATURES.md](./FEATURES.md)** - Description détaillée de toutes les fonctionnalités
- **[CONFIGURATION.md](./CONFIGURATION.md)** - Guide de configuration avancée
- **[GUIDE_TEST.md](./GUIDE_TEST.md)** - Instructions de test complètes
- **[CHANGELOG.md](./CHANGELOG.md)** - Historique des versions et modifications

## 👤 Auteur

**Fares Mrabet** - [GitHub](https://github.com/faresMrabet)

## 🙏 Remerciements

- Angular Team pour le framework
- GitHub pour l'API publique
- Communauté open source

---

⭐ N'oubliez pas de mettre une étoile si ce projet vous a aidé !
