# 🎯 Carte des Talents - Plateforme de Talents du Défi National

Une plateforme web moderne pour découvrir, partager et collaborer avec les talents d'une communauté engagée. Connectez-vous avec les meilleurs talents pour vos projets et collaborations.

## 🌟 Fonctionnalités Principales

### 📝 Profil Personnel
- Créez un profil détaillé avec vos compétences, passions et langues
- Ajoutez vos projets personnels avec descriptions et liens
- Indiquez ce que vous cherchez (mentoring, partenariats, freelance, etc.)
- Vérification du profil par les administrateurs

### 🔍 Recherche Avancée
- Recherche par mots-clés, compétences et langues
- Filtres multiples pour affiner les résultats
- Vue des talents vérifiés uniquement
- Résultats en temps réel

### 🗺️ Visualisations Interactives
- **Carte Interactive** : Visualisez les talents et les clusters de compétences
- **Nuage de Compétences** : Explorez les compétences les plus populaires
- **Vue Grille** : Cartes détaillées de chaque talent

### 🤝 Trouver un Collaborateur
- Section dédiée à la recherche de collaborateurs
- Système de favoris pour enregistrer vos talents préférés
- Contacter directement les talents
- Affichage détaillé du profil avec tous les projets

### ✅ Badge "Talent Verified"
- Système de vérification des profils
- Les administrateurs peuvent valider les talents
- Indicateur visuel clair pour les talents vérifiés
- Filtre pour les talents vérifiés uniquement

### 👨‍💼 Tableau de Bord Admin
- Gestion des demandes de vérification
- Approbation ou rejet des nouveaux talents
- Statistiques en temps réel
- Vue détaillée de chaque profil

## 🛠️ Stack Technologique

### Frontend
- **React 19** - Framework UI
- **Vite** - Build tool et dev server
- **Zustand** - Gestion d'état globale
- **Wouter** - Router léger
- **Lucide React** - Icônes
- **CSS3** - Styling moderne

### Architecture
- Composants modulaires et réutilisables
- Store Zustand pour l'état global
- Routing avec Wouter
- API locale (données en mémoire)

## 📦 Structure du Projet

```
carte-talent/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx        # Barre de navigation
│   │   ├── SearchBar.jsx         # Barre de recherche avec filtres
│   │   ├── TalentCard.jsx        # Carte talent
│   │   ├── SkillsCloud.jsx       # Nuage de compétences
│   │   └── InteractiveMap.jsx    # Carte interactive
│   ├── pages/
│   │   ├── HomePage.jsx          # Accueil
│   │   ├── TalentsPage.jsx       # Carte des talents
│   │   ├── ProfilePage.jsx       # Profil utilisateur
│   │   ├── CollaboratorsPage.jsx # Collaborateurs
│   │   └── AdminPage.jsx         # Tableau de bord admin
│   ├── store/
│   │   └── talentStore.js        # Zustand store
│   ├── styles/
│   │   ├── global.css            # Styles globaux
│   │   ├── Navigation.css
│   │   ├── SearchBar.css
│   │   ├── TalentCard.css
│   │   ├── TalentsPage.css
│   │   ├── ProfilePage.css
│   │   ├── CollaboratorsPage.css
│   │   ├── SkillsCloud.css
│   │   ├── InteractiveMap.css
│   │   ├── AdminPage.css
│   │   └── HomePage.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Installation et Utilisation

### Installation
```bash
cd carte-talent
npm install
```

### Développement
```bash
npm run dev
```
L'application est accessible sur `http://localhost:5174`

### Build pour Production
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## 📖 Utilisation

### 1. Créer un Profil
1. Allez à "Mon Profil"
2. Cliquez sur "Éditer"
3. Remplissez vos informations :
   - Nom, email, titre professionnel
   - Biographie et passions
   - Compétences techniques
   - Langues parlées
   - Projets personnels
   - Ce que vous cherchez
4. Cliquez sur "Sauvegarder le profil"

### 2. Découvrir les Talents
1. Allez à "Carte des Talents"
2. Utilisez la barre de recherche pour trouver des talents
3. Appliquez les filtres (compétences, langues, vérifiés)
4. Changez de vue (cartes, nuage, carte interactive)
5. Cliquez sur une carte pour voir le profil détaillé

### 3. Trouver un Collaborateur
1. Allez à "Trouver un Collaborateur"
2. Recherchez et filtrez les talents
3. Ajoutez en favoris
4. Contactez directement

### 4. Admin - Vérifier les Talents
1. Allez à "Admin" (admin uniquement)
2. Consultez la liste des talents en attente
3. Vérifiez les profils
4. Approuvez ou rejetez les demandes

## 🎨 Thème et Couleurs

```css
--primary: #2196F3         /* Bleu principal */
--primary-dark: #1976D2    /* Bleu foncé */
--primary-light: #E3F2FD   /* Bleu clair */
--secondary: #FF9800       /* Orange */
--success: #4CAF50         /* Vert */
--danger: #F44336          /* Rouge */
--dark: #212121            /* Texte sombre */
--light: #FAFAFA           /* Arrière-plan clair */
--gray: #757575            /* Texte gris */
```

## 📊 Données de Démonstration

L'application inclut 6 talents de démonstration :
- **Sophie Martin** - Développeuse Full Stack ✓ Vérifié
- **Marc Dupont** - Designer UX/UI ✓ Vérifié
- **Amira Kadri** - Data Scientist ✓ Vérifié
- **Jean Leclerc** - Chef de Projet Digital ⏳ En attente
- **Lisa Chen** - Growth Marketer ✓ Vérifié
- **Ahmed Hassan** - DevOps Engineer ✓ Vérifié

## 🔐 Gestion de l'État

### Store Zustand (talentStore.js)
```javascript
// Actions principales
addTalent(talent)           // Ajouter/mettre à jour un talent
deleteTalent(id)            // Supprimer un talent
setCurrentUser(user)        // Définir l'utilisateur courant
verifyTalent(id, verified)  // Vérifier un talent
searchTalents(query, filters) // Rechercher des talents
getAllTalents()             // Obtenir tous les talents
getStats()                  // Obtenir les statistiques
```

## 🎯 Intégration au Défi National

Cette plateforme s'intègre parfaitement au défi national en :
- ✅ Créant une communauté de talents visibles
- ✅ Facilitant les collaborations entre participants
- ✅ Valorisant les compétences et projets
- ✅ Créant un réseau national de talents vérifiés
- ✅ Permettant la découverte de talents pertinents

## 🔄 Fonctionnalités Futures

- [ ] Authentification réelle (OAuth2)
- [ ] Système de messagerie
- [ ] Notifications en temps réel
- [ ] Recommandations basées sur l'IA
- [ ] Intégration avec LinkedIn
- [ ] Événements et webinaires
- [ ] Statistiques avancées
- [ ] Export PDF du profil
- [ ] Blog et articles
- [ ] Support multilingue

## 📱 Responsivité

L'application est entièrement responsive et fonctionne parfaitement sur :
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## ♿ Accessibilité

- Navigation au clavier
- Contrastes WCAG AA
- Sémantique HTML correcte
- Labels explicites
- Aria-labels où nécessaire

## 📝 License

© 2025 Carte des Talents - Défi National

## 👨‍💻 Support

Pour toute question ou suggestion, veuillez contacter l'équipe de développement.

---

**Bienvenue sur la Carte des Talents !** 🎯✨
