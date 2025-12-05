# 🚀 Guide de Démarrage Rapide - Carte des Talents

## ✅ Prérequis
- Node.js 16+ installé
- npm ou yarn
- Un navigateur moderne

## 🎯 Démarrage Rapide

### 1. Installation
```bash
cd carte-talent
npm install
```

### 2. Lancer le serveur de développement
```bash
npm run dev
```

L'application ouvre sur : `http://localhost:5174`

### 3. Explorer l'application

#### 🏠 **Accueil**
- Découvrez les fonctionnalités principales
- Consultez les statistiques de la communauté
- Accédez directement à la création de profil

#### 👥 **Carte des Talents**
- **Recherche** : Tapez un nom, une compétence ou une langue
- **Filtres** : Appliquez des filtres sur les compétences, langues, vérification
- **Vues** :
  - 📇 **Cartes** : Vue en grille avec détails
  - ☁️ **Nuage** : Visualisation des compétences
  - 🗺️ **Carte** : Visualisation interactive des clusters

#### 📝 **Mon Profil**
1. Cliquez sur "Éditer"
2. Remplissez vos informations :
   - Infos personnelles
   - Compétences (tapez + Entrée)
   - Langues (tapez + Entrée)
   - Projets (ajoutez titre, description, lien)
   - Ce que vous cherchez (case à cocher)
3. Cliquez sur "Sauvegarder le profil"

#### 🤝 **Trouver un Collaborateur**
- Recherchez les talents idéaux
- 💬 Contactez-les directement
- ❤️ Ajoutez-les en favoris
- 👁️ Consultez le profil complet

#### 👨‍💼 **Admin Dashboard** (Admin uniquement)
- Consultez les talents en attente
- ✓ Approuvez ou ✗ Rejetez les profils
- 📊 Consultez les statistiques

## 💡 Astuces Utiles

### Ajouter plusieurs compétences rapidement
```
1. Tapez la compétence
2. Appuyez sur Entrée
3. Répétez
```

### Filtrer par vérification
- Allez à "Carte des Talents"
- Ouvrez les filtres
- Cochez "Talents vérifiés uniquement"

### Voir le profil détaillé
- Cliquez sur n'importe quelle carte talent
- Une modal s'affiche avec tous les détails

### Supprimer une compétence
- Cliquez le ✕ sur la compétence en mode édition

## 📊 Données de Démo

6 talents de démonstration sont disponibles :

| Nom | Rôle | Statut |
|-----|------|--------|
| Sophie Martin | Développeuse Full Stack | ✓ Vérifié |
| Marc Dupont | Designer UX/UI | ✓ Vérifié |
| Amira Kadri | Data Scientist | ✓ Vérifié |
| Jean Leclerc | Chef de Projet | ⏳ En attente |
| Lisa Chen | Growth Marketer | ✓ Vérifié |
| Ahmed Hassan | DevOps Engineer | ✓ Vérifié |

## 🎨 Personnalisation

### Modifier les couleurs
Éditez `src/styles/global.css` :
```css
:root {
  --primary: #2196F3;        /* Bleu principal */
  --secondary: #FF9800;      /* Orange */
  /* ... autres couleurs */
}
```

### Ajouter des talents
Éditez `src/App.jsx` dans le tableau `demoTalents` :
```javascript
{
  name: 'Votre Nom',
  email: 'email@example.com',
  title: 'Votre Titre',
  bio: 'Votre description',
  avatar: 'URL_AVATAR',
  skills: ['React', 'Python'],
  languages: ['Français', 'Anglais'],
  projects: [],
  collaboration: ['Mentoring', 'Partenariats'],
  verified: false,
}
```

## 🔧 Commandes Principales

```bash
npm run dev      # Démarrer le serveur de développement
npm run build    # Builder pour production
npm run lint     # Vérifier la syntaxe
npm run preview  # Prévisualiser la build production
```

## 📱 Tester sur Mobile

### Responsive Design
L'application fonctionne sur tous les appareils :
- Desktop : Vue complète
- Tablet : Vue optimisée
- Mobile : Navigation responsive

### Outils de développement
- Ouvrez les DevTools (F12)
- Allez à "Device Toolbar" (Ctrl+Shift+M)
- Testez sur différentes résolutions

## ❓ FAQ

**Q: Comment devenir admin?**
A: Actuellement, c'est une démo. Modifiez `App.jsx` pour changer `isAdmin: true`

**Q: Comment ajouter une base de données?**
A: Remplacez Zustand par une API (Firebase, PostgreSQL, etc.)

**Q: Comment déployer?**
A: Utilisez Vercel, Netlify, ou votre serveur préféré

**Q: Comment ajouter l'authentification?**
A: Intégrez Auth0, Firebase Auth, ou votre solution

## 🐛 Dépannage

### Port 5173 déjà utilisé?
```bash
npm run dev -- --port 3000
```

### Module non trouvé?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erreur de style CSS?
- Videz le cache du navigateur (Ctrl+Shift+Delete)
- Redémarrez le serveur

## 📚 Ressources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Zustand](https://github.com/pmndrs/zustand)
- [Wouter Router](https://github.com/molefrog/wouter)

## 🎓 Architecture

### Hiérarchie des Composants
```
App
├── Navigation
├── HomePage / TalentsPage / ProfilePage / CollaboratorsPage / AdminPage
└── Footer
```

### Flow de Données
```
User Action → Component → Zustand Store → Component Update
```

### Recherche
```
Query + Filters → searchTalents() → Filtered Results
```

## 🚀 Prochaines Étapes

1. ✅ Ajouter l'authentification
2. ✅ Connecter une base de données
3. ✅ Ajouter des notifications
4. ✅ Implémenter un système de messagerie
5. ✅ Ajouter des recommandations IA

## 📞 Support

Besoin d'aide? Consultez :
- 📖 README_PROJET.md (documentation complète)
- 🎯 src/pages/ (logique des pages)
- 📦 src/components/ (composants réutilisables)

---

**Vous êtes prêt à explorer la Carte des Talents!** 🎉
