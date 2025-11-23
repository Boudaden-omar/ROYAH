# Plateforme de Mise en Relation avec les Coopératives de la Vallée d'Ourika

Une application web moderne qui sert d'intermédiaire entre les clients et les coopératives de la **Vallée d'Ourika** dans la région d'**El Haouz, Marrakech-Safi**. Les clients peuvent rechercher des coopératives, filtrer par produits, et accéder à toutes les informations de contact.

## 🚀 Fonctionnalités

- **Page d'accueil** : Interface moderne dédiée à la Vallée d'Ourika
- **Recherche de produits** : Barre de recherche interactive pour trouver des coopératives par produit
- **Carte interactive** : Visualisation des coopératives de la vallée sur une carte avec Leaflet
- **Détails complets** : Page détaillée pour chaque coopérative avec :
  - Description
  - Liste des produits et services
  - Informations de contact (téléphone, email, site web)
  - Localisation sur la carte

## 🛠️ Technologies Utilisées

- **React.js** : Framework JavaScript pour l'interface utilisateur
- **React Router** : Navigation entre les pages
- **Leaflet** : Bibliothèque de cartes interactives
- **Lucide React** : Icônes modernes
- **CSS3** : Design moderne avec gradients et animations

## 📦 Installation

1. Installez les dépendances :
```bash
npm install
```

2. Lancez l'application en mode développement :
```bash
npm start
```

3. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🎨 Design

L'application utilise un design moderne avec :
- Gradients colorés créatifs (violet, bleu, rose)
- Animations fluides et transitions
- Interface responsive pour mobile et desktop
- Couleurs professionnelles et attrayantes

## 📁 Structure du Projet

```
src/
├── components/
│   ├── LandingPage.js          # Page d'accueil avec sélection de région
│   ├── RegionSearch.js         # Recherche et carte des coopératives
│   └── CooperativeDetails.js   # Détails d'une coopérative
├── data/
│   └── cooperatives.js         # Données des coopératives
├── App.js                      # Composant principal avec routing
└── index.js                    # Point d'entrée
```

## 🔧 Configuration

Les données des coopératives sont stockées dans `src/data/cooperatives.js`. Vous pouvez facilement ajouter, modifier ou supprimer des coopératives dans ce fichier.

## 📝 Notes

- L'application est spécifiquement ciblée sur la **Vallée d'Ourika** dans la province d'**El Haouz**
- Les images utilisent des URLs Unsplash pour la démonstration
- Les cartes utilisent OpenStreetMap (pas besoin de clé API)
- Les données sont actuellement statiques mais peuvent être facilement connectées à une API
- 10 coopératives de démonstration sont incluses, couvrant différents secteurs (agriculture, artisanat, produits laitiers, miel, argan, safran, etc.)

## 🚀 Build pour Production

```bash
npm run build
```

Cela créera un dossier `build` avec les fichiers optimisés pour la production.

