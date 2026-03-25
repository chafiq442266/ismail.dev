# EduWiki - Mini Wiki Statique

Une plateforme d'encyclopédie moderne et responsive présentant des articles technologiques de manière claire et structurée.

## 📋 Vue d'ensemble du projet

**EduWiki** est un site wiki statique développé en HTML5, CSS3 (Tailwind CSS) sans dépendances JavaScript complexes. Le site propose une navigation fluide et une mise en page agréable fidèle à un design moderne et professionnel.

### Objectifs
- ✅ Navigation simple et intuitive entre les pages
- ✅ Bonne lisibilité du contenu avec une hiérarchie claire
- ✅ Design moderne et structuré
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Utilisation d'HTML5 sémantique
- ✅ Organisation du code optimale

## 🗂️ Structure du projet

```
test/
├── index.html              # Page d'accueil
├── articles.html           # Liste de tous les articles
├── article-detail.html     # Page détail d'un article
└── README.md              # Ce fichier
```

### Architecture technologique

- **HTML5** : Sémantique structurelle
- **CSS3** : Via Tailwind CSS CDN (Flexbox, Grid, Responsive)
- **Material Symbols** : Icônes modernes
- **Fonts Google** : Epilogue (headline) + Inter (body)
- **Sans dépendances JavaScript** : Site 100% statique

## 📄 Pages du projet

### 1. **Accueil (index.html)**
**Contenu :**
- Header avec navigation
- Section Hero : Titre principal, description, image illustrative
- Section Introduction : Présentation du thème avec 4 cartes de features
- Article en avant : Asymmetric layout
- Footer complet

**User Story couverte :** US1

### 2. **Articles (articles.html)**
**Contenu :**
- Header avec navigation
- Section titre explicatif
- Grille de 6 articles (Cards) avec :
  - Image
  - Badge de catégorie
  - Titre
  - Description courte
  - Bouton "Lire plus"
- Section appel à l'action (newsletter)
- Footer

**User Story couverte :** US2

### 3. **Détail Article (article-detail.html)**
**Contenu :**
- Navigation avec bouton retour
- Titre et métadonnées (date, durée de lecture)
- Image featured
- Contenu riche avec :
  - Paragraphes
  - Titres H2/H3
  - Listes à puces
  - Mise en forme sémantique
- Boutons de navigation (parcourir d'autres articles, sauvegarder)
- Section articles connexes
- Footer

**User Stories couverts :** US3, US4

## 🎨 Design

### Palette de couleurs (Material Design 3)
```
Primary:        #003fb1 (Bleu)
Primary Dark:   #1a56db
Secondary:      #4b5c92
Tertiary:       #852b00 (Orange)
Surface:        #f7f9fb
Background:     #f7f9fb
```

### Typographie
- **Headlines** : Epilogue (400, 600, 700, 800)
- **Body** : Inter (400, 500, 600)
- **Labels** : Inter

### Composants réutilisables
- ✅ Navbar sticky avec logo et navigation
- ✅ Footer avec infos, liens et newsletter
- ✅ Cards articles avec hover effects
- ✅ Boutons hero gradient
- ✅ Sections thématiques avec espacement

## 📱 Responsive Design

Le site utilise Tailwind CSS pour la responsivité :
- **Mobile First** : Conception mobile prioritaire
- **Breakpoints utilisés** :
  - `md:` (768px) : Tablettes
  - `lg:` (1024px) : Desktops
- **Grid & Flexbox** : Layouts adaptatifs

## 🚀 Ouverture du site

### Option 1 : Navigateur local
Ouvrez simplement `index.html` dans votre navigateur :
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Option 2 : Serveur HTTP local (recommandé)
```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

Puis accédez à `http://localhost:8000`

## ✨ Fonctionnalités implémentées

### Navigation
- ✅ Navbar sticky sur toutes les pages
- ✅ Liens actifs indiqués visuellement
- ✅ Bouton retour sur page détail
- ✅ Liens de navigation fluides

### Contenu
- ✅ 6 articles variés avec catégories
- ✅ Contenu riche sur la page détail
- ✅ Images d'illustration de qualité (Unsplash)
- ✅ Structure sémantique HTML5

### UX/UI
- ✅ Hover effects subtils
- ✅ Transitions fluides
- ✅ Icônes Material Symbols
- ✅ Espacement cohérent (Tailwind spacing)
- ✅ CTA clairs et visibles

## 🔧 Personnalisation

### Modifier les couleurs
Allez dans la section `<script id="tailwind-config">` de chaque page et modifiez la palette :
```javascript
colors: {
    "primary": "#003fb1",        // Changez cette couleur
    "tertiary": "#852b00",       // Et celle-ci
    // ... etc
}
```

### Remplacer les articles
Dans `articles.html` et `article-detail.html`, remplacez :
- Les titres
- Les descriptions
- Les images (URLs ou chemins locaux)
- Les catégories

### Ajouter une nouvelle page
1. Dupliquez `index.html`
2. Modifiez le contenu
3. Ajoutez le lien dans la navbar de toutes les pages

## 📊 Critères de performance (Couverts)

| Critère | Statut | Détail |
|---------|--------|--------|
| Qualité du design | ✅ | Design moderne, cohérent, Material Design 3 |
| Respect structure 3 pages | ✅ | Accueil, Articles, Détail |
| HTML5 sémantique | ✅ | `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` |
| Organisation code | ✅ | Indentation, structure logique, commentaires |
| Respect du brief | ✅ | Toutes les user stories couvertes |
| Responsive | ✅ | Mobile, tablet, desktop |

## 📝 Livrables

- ✅ **Code source** : 3 fichiers HTML à jour
- ✅ **Responsive Design** : Testé sur des résolutions variées
- ✅ **Documentation** : Ce README complet
- ✅ **Design cohérent** : Suivant la maquette fournie
- ✅ **Navigation fluide** : Entre les 3 pages

## 🎓 Compétences transversales démontrées

- **Intégration Web** : HTML5 + CSS3 (Tailwind)
- **Responsive Design** : Mobile first, breakpoints, flexbox/grid
- **Accessibilité** : Sémantique HTML, contraste, structure logique
- **UX/UI** : Hiérarchie visuelle, micro-interactions, feedback utilisateur
- **Organisation** : Code structure, composants réutilisables
- **Performance** : Pas de dépendances inutiles, optimisation images

## 📅 Dates du projet
- **Lancement** : 24/03/2026
- **Rendu** : 27/03/2026 avant 21:00
- **Durée** : 3 jours

---

**Créé le 25 mars 2026** par WebNova pour EduWiki
