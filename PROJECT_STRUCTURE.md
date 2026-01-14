# 🏗️ Structure du Projet Travel Agency Website

## 📂 Organisation des Fichiers

```
travel-website/
│
├── 📁 client/                          # Frontend React + Vite
│   ├── 📁 src/
│   │   ├── 📁 components/              # Composants réutilisables
│   │   │   ├── Header.tsx              # Navigation principale avec menu burger
│   │   │   ├── Footer.tsx              # Pied de page avec liens
│   │   │   ├── MobileMenu.tsx          # Menu burger pour mobile
│   │   │   ├── HeroSection.tsx         # Section héro réutilisable
│   │   │   ├── TourCard.tsx            # Carte de tour
│   │   │   ├── DestinationCard.tsx     # Carte de destination
│   │   │   ├── ErrorBoundary.tsx       # Gestion des erreurs
│   │   │   ├── ManusDialog.tsx         # Dialog personnalisé
│   │   │   ├── Map.tsx                 # Intégration Google Maps
│   │   │   └── 📁 ui/                  # Composants shadcn/ui
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── dialog.tsx
│   │   │       └── ... (30+ composants)
│   │   │
│   │   ├── 📁 pages/                   # Pages de l'application
│   │   │   ├── Home.tsx                # Page d'accueil avec carousel
│   │   │   ├── Tours.tsx               # Page des tours avec filtrage
│   │   │   ├── Destinations.tsx        # Page des destinations
│   │   │   ├── About.tsx               # Page à propos
│   │   │   ├── Contact.tsx             # Page contact
│   │   │   └── NotFound.tsx            # Page 404
│   │   │
│   │   ├── 📁 contexts/                # Contextes React
│   │   │   └── ThemeContext.tsx        # Gestion du thème
│   │   │
│   │   ├── 📁 hooks/                   # Hooks personnalisés
│   │   │   └── (vide - à remplir)
│   │   │
│   │   ├── 📁 lib/                     # Utilitaires
│   │   │   └── (vide - à remplir)
│   │   │
│   │   ├── App.tsx                     # Routeur principal
│   │   ├── main.tsx                    # Point d'entrée React
│   │   └── index.css                   # Styles globaux + Tailwind
│   │
│   ├── 📁 public/                      # Ressources statiques
│   │   ├── 📁 images/                  # Images Unsplash
│   │   │   ├── YXnYY0anuS9L.jpg       # Égypte
│   │   │   ├── ZUxffcaBsxRU.jpg       # USA
│   │   │   ├── NadbAkwA9Amo.jpg       # Turquie
│   │   │   ├── 5nCJpqKWzZAg.jpg       # Australie
│   │   │   ├── b4BGCc8h6Kwu.jpg       # France
│   │   │   ├── ZczmI8ymIZzW.jpg       # Grèce
│   │   │   ├── 3pghBviGZTro.jpg       # UAE
│   │   │   └── ... (autres images)
│   │   │
│   │   └── 📁 assets/                  # Assets Figma
│   │       ├── *.svg                   # Icônes SVG
│   │       └── *.webp                  # Images Figma
│   │
│   ├── index.html                      # HTML principal
│   ├── vite.config.ts                  # Configuration Vite
│   └── tsconfig.json                   # Configuration TypeScript
│
├── 📁 server/                          # Backend Express (placeholder)
│   ├── index.ts                        # Serveur principal
│   └── tsconfig.json                   # Configuration TypeScript
│
├── 📁 shared/                          # Code partagé
│   └── const.ts                        # Constantes
│
├── 📄 package.json                     # Dépendances et scripts
├── 📄 tsconfig.json                    # Configuration TypeScript globale
├── 📄 tailwind.config.ts               # Configuration Tailwind CSS
├── 📄 postcss.config.js                # Configuration PostCSS
├── 📄 vite.config.ts                   # Configuration Vite
├── 📄 README.md                        # Documentation principale
├── 📄 COMMITS_STRUCTURE.md             # Structure des commits
└── 📄 PROJECT_STRUCTURE.md             # Ce fichier
```

---

## 🎯 Architecture des Composants

### Composants Réutilisables
```
Header
├── Logo
├── Navigation
│   ├── Links (Home, Tours, Destinations, About, Contact)
│   └── MobileMenu (sur mobile)
└── Auth Buttons (Log in, Sign up)

Footer
├── Links Section
│   ├── Tours
│   ├── Destinations
│   ├── About Us
│   └── Contact
├── Legal Links
│   ├── Privacy Policy
│   ├── Terms
│   └── Blog
└── Copyright

TourCard
├── Image
├── Badge (Special offer, % off)
├── Title
└── Hover Effects

DestinationCard
├── Image
├── Overlay
├── Title
├── Tour Count
└── Hover Effects
```

### Pages
```
Home
├── Header
├── Hero Section (Search Bar)
├── Popular Destinations (Grid 2x3)
├── Top Tours (Carousel avec navigation)
├── Why Book With Us (3 colonnes)
├── CTA Section
└── Footer

Tours
├── Header
├── Filter Buttons (All, Adventure, Beach, Mountain, Luxury)
├── Tour Cards Grid
└── Footer

Destinations
├── Header
├── Destination Cards
└── Footer

About
├── Header
├── Company Info
├── Team Section
└── Footer

Contact
├── Header
├── Contact Form
├── Contact Info
└── Footer
```

---

## 🎨 Système de Design

### Couleurs
- **Primaire:** Teal (#14b8a6)
- **Secondaire:** Gris (#f3f2f2)
- **Texte:** Noir (#000000)
- **Fond:** Blanc (#ffffff)

### Typographie
- **Titres:** Golos Text (Bold)
- **Corps:** Inter (Regular)
- **Tailles:** 
  - H1: 48px (Desktop), 32px (Mobile)
  - H2: 36px (Desktop), 24px (Mobile)
  - Body: 16px

### Espacement
- **Padding:** 16px, 24px, 32px
- **Margin:** 8px, 16px, 24px, 32px
- **Gap:** 16px, 24px, 32px

### Breakpoints Tailwind
- **sm:** 640px
- **md:** 768px
- **lg:** 1024px
- **xl:** 1280px
- **2xl:** 1536px

---

## 📊 État et Gestion

### État Global (React Context)
- **ThemeContext:** Gestion du thème (light/dark)

### État Local (useState)
- **Home.tsx:** `currentIndex` pour le carousel
- **Tours.tsx:** `selectedFilter` pour le filtrage

### Optimisation
- **useMemo:** Filtrage des tours pour les performances
- **useRef:** Référence du container du carousel

---

## 🔗 Routes

```
/              → Home
/tours         → Tours avec filtrage
/destinations  → Destinations
/about         → About Us
/contact       → Contact
/404           → Not Found (fallback)
```

---

## 📦 Dépendances Principales

### Frontend
- **react:** 19.2.1
- **react-dom:** 19.2.1
- **vite:** 7.1.7
- **tailwindcss:** 4.1.14
- **shadcn/ui:** Composants UI
- **lucide-react:** Icônes
- **wouter:** Routeur léger
- **framer-motion:** Animations

### Backend (Placeholder)
- **express:** 4.21.2
- **typescript:** 5.6.3

---

## 🚀 Scripts Disponibles

```bash
# Développement
pnpm dev              # Lancer le serveur de dev

# Build
pnpm build            # Build pour production
pnpm preview          # Prévisualiser la build

# Vérification
pnpm check            # Vérifier les erreurs TypeScript
pnpm format           # Formater le code

# Production
pnpm start            # Lancer le serveur de production
```

---

## ✅ Checklist de Fonctionnalités

### Page d'Accueil
- [x] Hero section avec search bar
- [x] Popular Destinations (6 destinations)
- [x] Top Tours Carousel avec navigation Suivant/Précédent
- [x] Why Book With Us (3 colonnes)
- [x] CTA Section

### Page Tours
- [x] Filtrage par catégorie (All, Adventure, Beach, Mountain, Luxury)
- [x] Affichage des tours filtrés
- [x] Responsive design

### Page Destinations
- [x] Grille de destinations
- [x] Images Unsplash
- [x] Informations de destination

### Page About
- [x] Contenu à propos
- [x] Images
- [x] Responsive

### Page Contact
- [x] Formulaire de contact
- [x] Informations de contact
- [x] Responsive

### Navigation
- [x] Header avec logo et navigation
- [x] Menu burger sur mobile
- [x] Footer avec liens
- [x] Tous les liens internes fonctionnent

### Responsive
- [x] Mobile (< 640px)
- [x] Tablette (640px - 1024px)
- [x] Desktop (> 1024px)

### Performance
- [x] Aucune erreur TypeScript
- [x] Images optimisées
- [x] Code splitting
- [x] Lazy loading des images

---

## 🔄 Flux de Développement

1. **Créer un composant** → `client/src/components/`
2. **Créer une page** → `client/src/pages/`
3. **Ajouter la route** → `client/src/App.tsx`
4. **Tester** → `pnpm dev`
5. **Vérifier TypeScript** → `pnpm check`
6. **Commit** → `git commit -m "feat: description"`
7. **Checkpoint** → `webdev_save_checkpoint`

---

## 📝 Conventions

### Nommage des Fichiers
- **Composants:** PascalCase (Header.tsx)
- **Pages:** PascalCase (Home.tsx)
- **Utilitaires:** camelCase (utils.ts)
- **Styles:** index.css

### Nommage des Variables
- **Composants React:** PascalCase
- **Variables:** camelCase
- **Constantes:** UPPER_SNAKE_CASE

### Imports
```tsx
// Ordre d'import
import { useState } from "react";           // React
import { Button } from "@/components/ui";   // shadcn/ui
import Header from "@/components/Header";   // Composants custom
import { formatDate } from "@/lib/utils";   // Utilitaires
```

---

## 🐛 Debugging

### Erreurs Courantes
1. **Scroll horizontal:** Vérifier `overflow-x-auto` sur les containers
2. **Images manquantes:** Vérifier les chemins `/images/`
3. **Erreurs TypeScript:** Exécuter `pnpm check`
4. **Responsive:** Tester avec DevTools (F12)

### Outils
- **Browser DevTools:** F12
- **React DevTools:** Extension Chrome
- **TypeScript:** `pnpm check`
- **Logs:** `console.log()` ou DevTools

---

## 📚 Ressources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Vite](https://vitejs.dev)
- [TypeScript](https://www.typescriptlang.org)

---

**Dernière mise à jour:** 14 Jan 2026
**Statut:** Production-Ready ✅
