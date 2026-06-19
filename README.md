# 🌿 SUNU DJAM — Site Santé & Bien-être

**SUNU DJAM** est un site web professionnel dédié à la santé et au bien-être, développé en **HTML5, CSS3 et JavaScript (ES6) pur**, sans aucun framework. Le design s'inspire des codes visuels d'Apple, Stripe et Google Material Design, avec une palette **vert / blanc / bleu clair / gris clair** et la police **Poppins**.

## 📁 Structure du projet

```
sunu-djam/
│
├── index.html              # Page principale (toutes les sections)
├── README.md                # Documentation du projet
│
├── css/
│   ├── style.css            # Styles principaux (design, layout, composants)
│   └── responsive.css       # Media queries (tablette / mobile)
│
├── js/
│   └── main.js               # Toutes les fonctionnalités JavaScript
│
└── images/
    ├── favicon.svg           # Favicon du site
    ├── logo.svg               # Logo SUNU DJAM (header / footer)
    └── hero-illustration.svg  # Illustration de la section Hero
```

## 🚀 Lancer le projet en local

Aucune installation n'est nécessaire : il s'agit d'un site 100% statique.

1. Téléchargez ou clonez le dossier `sunu-djam`.
2. Ouvrez simplement le fichier `index.html` dans votre navigateur,
   **ou** lancez un petit serveur local pour un rendu optimal :

   ```bash
   # Avec Python
   python3 -m http.server 8000

   # Avec Node.js (http-server)
   npx http-server
   ```
3. Rendez-vous sur `http://localhost:8000`.

## 🌐 Déploiement

Le site est prêt à être déployé tel quel sur :

- **GitHub Pages** : poussez le dossier sur un repo GitHub, puis activez Pages dans les paramètres (branche `main`, dossier racine).
- **Netlify** : glissez-déposez le dossier dans l'interface Netlify Drop, ou connectez votre repo Git.
- **Vercel** : importez le repo Git, aucune commande de build n'est nécessaire (site statique).

## 🎨 Design

| Élément       | Valeur                                  |
|----------------|------------------------------------------|
| Police         | [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts) |
| Couleur verte  | `#1E8A5F`                                 |
| Couleur bleue  | `#2BA9C2`                                 |
| Fond clair     | `#F7F9F9` / `#FFFFFF`                     |
| Rayons         | Coins arrondis (8px à 28px)               |
| Ombres         | Douces, inspirées d'Apple / Stripe        |

Toutes les couleurs, espacements et rayons sont centralisés dans des **variables CSS** (`:root`) en haut du fichier `css/style.css`, facilitant la personnalisation du thème.

## 🖼️ Images utilisées

- Les illustrations (logo, favicon, illustration du héros) sont des **SVG faits main**, légers et modifiables.
- Les photographies (médecins, alimentation, sport, familles, portraits) proviennent de **services de placeholders basés sur des banques de photos libres de droits** (via mots-clés thématiques). 
  👉 **Avant une mise en production réelle**, il est recommandé de remplacer ces images par de vraies photos libres de droits téléchargées depuis [Unsplash](https://unsplash.com), [Pexels](https://pexels.com) ou vos propres visuels, puis de les placer dans le dossier `images/` en mettant à jour les chemins `src` dans `index.html`.

## ⚙️ Fonctionnalités JavaScript (`js/main.js`)

| Fonctionnalité                  | Description |
|----------------------------------|--------------|
| **Menu hamburger**               | Ouvre/ferme la navigation sur mobile et tablette |
| **Mode sombre**                  | Bascule clair/sombre, préférence mémorisée (`localStorage`) |
| **Slider de témoignages**        | Défilement automatique + flèches + points de navigation, pause au survol |
| **Accordéon FAQ**                | Ouverture/fermeture exclusive des questions |
| **Recherche d'articles**         | Filtrage en direct par titre / catégorie, insensible aux accents |
| **Validation de formulaire**     | Contrôle des champs (nom, prénom, email, téléphone, sujet, message) avec messages d'erreur clairs |
| **Bouton retour en haut**        | Apparaît après défilement, retour fluide en haut de page |
| **Défilement fluide**            | Navigation interne en `scroll-behavior: smooth` |
| **Animations au scroll**         | Apparition progressive des blocs via `IntersectionObserver` |
| **Freins anti-inspection**       | Clic droit désactivé, raccourcis F12 / Ctrl+Shift+I/J/C / Ctrl+U / Ctrl+S bloqués |

> ⚠️ **À propos des freins anti-inspection** : ces blocages (clic droit, raccourcis DevTools) sont de simples **dissuasions visuelles**, pas une protection réelle. Le navigateur télécharge toujours le HTML/CSS/JS pour afficher la page : n'importe qui peut les récupérer via les outils réseau, en désactivant JavaScript, via `view-source:`, ou avec un autre navigateur. Ne vous fiez jamais à ce type de script pour protéger un contenu réellement sensible (utilisez plutôt une protection côté serveur, une authentification, ou ne publiez pas le code sensible côté client).

## ✅ Accessibilité & SEO

- Balises HTML **sémantiques** (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Attributs `alt` descriptifs sur toutes les images.
- Lien d'évitement (« Aller au contenu principal ») pour la navigation au clavier.
- Focus clavier visible sur tous les éléments interactifs.
- Respect de `prefers-reduced-motion` pour les utilisateurs sensibles aux animations.
- Meta `title`, `description`, `keywords`, balises Open Graph et favicon inclus dans le `<head>`.

## 🛠️ Personnalisation rapide

- **Couleurs** → modifier les variables dans `:root` (`css/style.css`).
- **Contenu des services / articles** → éditer directement les blocs `<article>` correspondants dans `index.html`.
- **Coordonnées de contact** → section `#contact` et `<footer>` dans `index.html`.
- **Logo** → remplacer `images/logo.svg` par votre propre fichier (mêmes dimensions recommandées : 220×56).

## 📄 Licence

Projet livré à des fins de démonstration / mise en production par le client **SUNU DJAM**. Les illustrations SVG fournies sont libres d'utilisation et de modification dans le cadre de ce projet.

---

Développé avec ❤️ en HTML, CSS & JavaScript natifs — sans framework.
