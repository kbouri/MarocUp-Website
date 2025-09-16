# MarocUp Website

Un site web professionnel, moderne et startup-friendly pour MarocUp, un événement dédié aux startups early-stage fondées par des Marocains.

## 🌟 À propos

MarocUp est un événement non-lucratif conçu pour aider les startups early-stage à franchir l'étape suivante grâce à un mentoring personnalisé, un concours de pitch sélectif et une exposition directe à l'écosystème entrepreneurial marocain.

**Dates :** 19 & 20 Décembre 2025  
**Lieu :** Rabat, Maroc  
**Motto :** Inspirer, Connecter, Innover

## 🎯 Objectifs du Site

1. **Convaincre les startups** de postuler et participer
2. **Montrer le sérieux et le professionnalisme** de l'événement
3. **Mettre en avant les mentors, membres du jury et partenaires**
4. **Attirer les médias, acteurs de l'écosystème et sponsors**

## 🎨 Design & UX

### Caractéristiques
- **Responsive** (mobile-first)
- **Minimaliste et énergique** avec beaucoup d'espace blanc
- **Couleurs du drapeau marocain** : Rouge #C8102E et Vert #006233
- **Typographie moderne** style startup-tech, élégante et lisible
- **Navigation fluide** avec menu sticky en haut
- **Structure modulaire** : chaque page est indépendante

### Palette de Couleurs
```css
--primary-red: #C8102E    /* Rouge marocain */
--primary-green: #006233  /* Vert marocain */
--text-dark: #1a1a1a      /* Texte principal */
--text-light: #666        /* Texte secondaire */
--white: #ffffff          /* Blanc */
--light-gray: #f8f9fa     /* Gris clair */
```

## 📱 Pages

### 1. **Accueil** (`index.html`)
- Section Hero avec logo MarocUp et CTA principal
- 3 blocs d'icônes : Mentoring, Pitch Competition, Networking
- Section CTA répétée

### 2. **À propos** (`about.html`)
- Mission et valeurs de MarocUp
- Histoire et impact
- Statistiques clés

### 3. **Programme** (`program.html`)
- Timeline verticale des 2 jours
- Détail des activités et workshops
- Points forts du programme

### 4. **Candidater** (`apply.html`)
- Appel à candidatures avec deadline
- Critères d'éligibilité
- Formulaire de candidature complet avec validation

### 5. **Mentors & Jury** (`mentors.html`)
- Profils des mentors (Jour 1)
- Membres du jury (Jour 2)
- Filtrage par expertise

### 6. **Infos pratiques** (`info.html`)
- Détails de l'événement
- Logos des partenaires
- FAQ et informations de contact

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec CSS Grid et Flexbox
- **JavaScript ES6+** - Interactivité et fonctionnalités
- **Font Awesome** - Icônes
- **Google Fonts** - Typographie Inter

## 📁 Structure du Projet

```
marocup-website/
├── index.html          # Page d'accueil
├── about.html          # Page À propos
├── program.html        # Page Programme
├── apply.html          # Page Candidature
├── mentors.html        # Page Mentors & Jury
├── info.html           # Page Infos pratiques
├── styles.css          # Styles CSS principaux
├── script.js           # JavaScript et interactions
└── README.md           # Documentation
```

## 🚀 Fonctionnalités

### Navigation
- Menu sticky avec effet de transparence
- Navigation mobile responsive avec hamburger menu
- Indicateurs de page active

### Formulaires
- Validation en temps réel
- Compteur de caractères pour le pitch
- Upload de fichiers avec preview
- Messages de succès/erreur

### Filtrage
- Filtrage des mentors par expertise
- Boutons de filtre interactifs
- Animation des transitions

### Responsive Design
- Breakpoints : 768px (tablet), 480px (mobile)
- Grilles adaptatives avec CSS Grid
- Typographie responsive

## 🎯 SEO & Performance

### Optimisations
- Meta tags complets pour chaque page
- Structure HTML sémantique
- Images optimisées avec placeholders
- CSS et JS minifiés (à implémenter)

### Mots-clés Ciblés
- "startup Morocco"
- "early-stage"
- "Moroccan diaspora"
- "pitch competition"
- "mentoring"

## 📱 Responsive Breakpoints

```css
/* Desktop First */
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }
```

## 🔧 Installation & Utilisation

1. **Cloner le projet**
   ```bash
   git clone [repository-url]
   cd marocup-website
   ```

2. **Ouvrir dans un navigateur**
   - Double-cliquer sur `index.html`
   - Ou utiliser un serveur local

3. **Développement**
   - Modifier les fichiers HTML/CSS/JS
   - Rafraîchir le navigateur pour voir les changements

## 🎨 Personnalisation

### Couleurs
Modifier les variables CSS dans `:root` :
```css
:root {
    --primary-red: #C8102E;
    --primary-green: #006233;
    /* ... autres variables */
}
```

### Contenu
- Mettre à jour les textes dans les fichiers HTML
- Remplacer les placeholders d'images
- Modifier les informations de contact

### Logos des Partenaires
Remplacer les placeholders dans `info.html` par de vrais logos :
```html
<div class="partner-logo">
    <img src="path/to/logo.png" alt="Nom du partenaire">
</div>
```

## 📊 Analytics & Tracking

### À Implémenter
- Google Analytics 4
- Facebook Pixel
- LinkedIn Insight Tag
- Tracking des conversions (candidatures)

## 🔒 Sécurité

### Formulaire de Candidature
- Validation côté client
- Protection CSRF (à implémenter)
- Limitation de taille des fichiers
- Sanitisation des données

## 🚀 Déploiement

### Options Recommandées
- **Netlify** - Déploiement gratuit et facile
- **Vercel** - Performance optimale
- **GitHub Pages** - Intégration Git native
- **Hébergement traditionnel** - Contrôle total

### Étapes de Déploiement
1. Optimiser les images
2. Minifier CSS/JS
3. Tester sur différents appareils
4. Configurer le domaine personnalisé
5. Mettre en place SSL

## 📈 Maintenance

### Mises à Jour Régulières
- Vérifier la compatibilité navigateurs
- Optimiser les performances
- Mettre à jour les informations de l'événement
- Ajouter de nouveaux partenaires

### Monitoring
- Temps de chargement des pages
- Taux de conversion des candidatures
- Engagement utilisateur
- Erreurs JavaScript

## 🤝 Contribution

### Guidelines
- Respecter la structure existante
- Maintenir la cohérence visuelle
- Tester sur mobile et desktop
- Documenter les modifications

## 📞 Support

**Contact :** contact@marocup.com  
**Site :** [marocup.com](https://marocup.com)  
**LinkedIn :** [@marocup](https://linkedin.com/company/marocup)  
**Instagram :** [@marocup](https://instagram.com/marocup)

## 📄 Licence

© 2025 MarocUp. Tous droits réservés.

---

**MarocUp - Inspirer, Connecter, Innover** 🇲🇦
