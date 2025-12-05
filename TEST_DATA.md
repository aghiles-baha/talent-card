# 📊 Données de Test - Carte des Talents

## 🎯 Talents de Démonstration Inclus

### 1. Sophie Martin - Développeuse Full Stack ✓ Vérifié
```json
{
  "name": "Sophie Martin",
  "email": "sophie@example.com",
  "title": "Développeuse Full Stack",
  "bio": "Passionnée par React et Node.js avec 5 ans d'expérience. Spécialisée dans les applications web modernes.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
  "skills": ["React", "Node.js", "Python", "PostgreSQL", "Docker"],
  "languages": ["Français", "Anglais", "Espagnol"],
  "projects": [
    {
      "title": "AppBudget",
      "description": "Application de gestion budgétaire",
      "link": "https://example.com"
    },
    {
      "title": "CollabHub",
      "description": "Plateforme collaborative",
      "link": "https://example.com"
    }
  ],
  "collaboration": ["Mentoring", "Partenariats", "Co-création"],
  "passions": "Tech, Entreprise, Développement personnel",
  "verified": true
}
```

### 2. Marc Dupont - Designer UX/UI ✓ Vérifié
```json
{
  "name": "Marc Dupont",
  "email": "marc@example.com",
  "title": "Designer UX/UI",
  "bio": "Créateur d'interfaces innovantes et accessibles. Experts en design thinking et prototypage.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Marc",
  "skills": ["Figma", "Prototypage", "UX Research", "Design System", "Illustrator"],
  "languages": ["Français", "Anglais"],
  "projects": [
    {
      "title": "Design Portfolio",
      "description": "Portfolio personnel",
      "link": "https://example.com"
    }
  ],
  "collaboration": ["Aide sur des projets", "Freelance", "Partenariats"],
  "passions": "Design, Art numérique, Innovation",
  "verified": true
}
```

### 3. Amira Kadri - Data Scientist ✓ Vérifié
```json
{
  "name": "Amira Kadri",
  "email": "amira@example.com",
  "title": "Data Scientist",
  "bio": "Spécialisée en machine learning et analyse de données. Passionnée par IA et insights données.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Amira",
  "skills": ["Python", "TensorFlow", "Data Analysis", "SQL", "Statistics"],
  "languages": ["Français", "Anglais", "Arabe"],
  "projects": [
    {
      "title": "ML Model",
      "description": "Modèle prédictif",
      "link": "https://example.com"
    }
  ],
  "collaboration": ["Mentoring", "Co-création"],
  "passions": "IA, Science des données, Innovation",
  "verified": true
}
```

### 4. Jean Leclerc - Chef de Projet Digital ⏳ En attente
```json
{
  "name": "Jean Leclerc",
  "email": "jean@example.com",
  "title": "Chef de Projet Digital",
  "bio": "Gestionnaire de projets agiles avec expertise en transformation digitale.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Jean",
  "skills": ["Agile", "Scrum", "Management", "Leadership", "Stratégie"],
  "languages": ["Français", "Anglais", "Allemand"],
  "projects": [],
  "collaboration": ["Aide sur des projets", "Mentoring", "Partenariats"],
  "passions": "Gestion de projet, Leadership, Transformation",
  "verified": false
}
```

### 5. Lisa Chen - Growth Marketer ✓ Vérifié
```json
{
  "name": "Lisa Chen",
  "email": "lisa@example.com",
  "title": "Growth Marketer",
  "bio": "Experte en growth marketing et stratégie digitale. Passion pour l'acquisition et la rétention.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
  "skills": ["Marketing Digital", "Growth Hacking", "Analytics", "SEO", "Social Media"],
  "languages": ["Français", "Anglais", "Chinois"],
  "projects": [
    {
      "title": "Growth Strategy",
      "description": "Stratégie de croissance",
      "link": "https://example.com"
    }
  ],
  "collaboration": ["Freelance", "Partenariats", "Co-création"],
  "passions": "Marketing, Entrepreneuriat, Startup",
  "verified": true
}
```

### 6. Ahmed Hassan - DevOps Engineer ✓ Vérifié
```json
{
  "name": "Ahmed Hassan",
  "email": "ahmed@example.com",
  "title": "DevOps Engineer",
  "bio": "Spécialiste infrastructure et automatisation. Passionné par les technologies cloud.",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed",
  "skills": ["Kubernetes", "AWS", "Docker", "CI/CD", "Terraform"],
  "languages": ["Français", "Anglais", "Arabe"],
  "projects": [],
  "collaboration": ["Aide sur des projets", "Mentoring"],
  "passions": "Cloud, Infrastructure, Automatisation",
  "verified": true
}
```

## 🔍 Scénarios de Test

### Test 1: Recherche par Compétence
**Action**: Tapez "React" dans la barre de recherche
**Résultat attendu**: Sophie Martin apparaît

### Test 2: Filtrage par Langue
**Action**: Ouvrez les filtres, cochez "Anglais"
**Résultat attendu**: 6 talents trouvés (tous parlent anglais)

### Test 3: Talents Vérifiés
**Action**: Cochez "Talents vérifiés uniquement"
**Résultat attendu**: 5 talents (Jean n'apparaît pas)

### Test 4: Recherche Combinée
**Action**: Cherchez "Data" + filtrez "Arabe"
**Résultat attendu**: Amira Kadri

### Test 5: Vue Nuage
**Action**: Cliquez sur l'onglet "Nuage"
**Résultat attendu**: Affichage des compétences avec tailles différentes

### Test 6: Vue Carte
**Action**: Cliquez sur l'onglet "Carte"
**Résultat attendu**: Visualisation interactive des clusters

### Test 7: Profil Complet
**Action**: Cliquez sur une carte talent
**Résultat attendu**: Modal avec tous les détails

### Test 8: Ajouter un Talent
**Action**: Allez à "Mon Profil", éditez, remplissez tout
**Résultat attendu**: Profil sauvegardé et visible dans la liste

## 📋 Requêtes de Test Recommandées

### Recherches Textuelles à Tester
- "React" → Sophie
- "Design" → Marc
- "Data" → Amira
- "Project" → Jean
- "Cloud" → Ahmed
- "Marketing" → Lisa

### Combinaisons de Filtres
- React + Français → Sophie
- Python + Arabe → Amira
- Designer + English → Marc
- Cloud + AWS → Ahmed
- Startup + Chinese → Lisa

### Autres Tests
- Vérifier le badge ✓ sur les profils vérifiés
- Compter les compétences uniques dans le nuage
- Tester la réactivité sur mobile
- Tester le sombre et clair

## 🧪 Ajouter vos Propres Données

### Dans le fichier App.jsx
```javascript
// Ligne 55-100 environ
const demoTalents = [
  {
    name: 'Votre Nom',
    email: 'votre@email.com',
    title: 'Votre Titre',
    bio: 'Votre description',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=YourName',
    skills: ['Compétence1', 'Compétence2'],
    languages: ['Langue1', 'Langue2'],
    projects: [
      { title: 'Projet 1', description: 'Desc', link: 'https://...' }
    ],
    collaboration: ['Mentoring', 'Partenariats'],
    passions: 'Vos passions',
    verified: true/false
  }
  // ... autres talents
];
```

## 🎨 Avatars Disponibles

L'app utilise DiceBear pour les avatars:
```
https://api.dicebear.com/7.x/avataaars/svg?seed=SEED_NAME
```

Styles disponibles:
- avataaars (par défaut)
- big-ears
- big-smile
- croodles
- identicon
- initials
- micah
- pixel-art
- personas
- thumbs

### Exemples
```
https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie
https://api.dicebear.com/7.x/big-ears/svg?seed=Marc
https://api.dicebear.com/7.x/pixel-art/svg?seed=Amira
```

## 📊 Statistiques Calculées

### Compétences Globales (6 talents)
- React, Node.js, Python, PostgreSQL, Docker (1 chacun)
- Figma, Design System, UX Research (Marc)
- TensorFlow, Data Analysis (Amira)
- Et bien d'autres...

### Langues Parlées (6 talents)
- Français: 6/6 (100%)
- Anglais: 6/6 (100%)
- Espagnol, Arabe, Allemand, Chinois: 1 chacun

### Types de Collaboration
- Mentoring: 4 talents
- Partenariats: 5 talents
- Freelance: 2 talents
- Co-création: 3 talents

### Vérification
- Vérifiés: 5/6 (83%)
- En attente: 1/6 (17%)

## 🚀 Performance de Recherche

### Timing Attendu
- Recherche simple: < 5ms
- Avec filtres: < 10ms
- Visualisation nuage: < 100ms
- Visualisation carte: < 150ms

## 🔄 Cycle de Test Complet

1. ✅ Charger la page d'accueil
2. ✅ Allez à "Carte des Talents"
3. ✅ Testez chaque vue (cartes, nuage, carte)
4. ✅ Testez la recherche (simples et combinées)
5. ✅ Cliquez sur les profils
6. ✅ Allez à "Trouver un Collaborateur"
7. ✅ Testez les favoris
8. ✅ Allez à "Mon Profil"
9. ✅ Créez/éditez un profil
10. ✅ Allez à "Admin" et validez un talent

## 📝 Notes pour les Tests Futurs

- Tests unitaires pour le store
- Tests d'intégration pour les pages
- Tests E2E avec Cypress
- Tests de performance avec Lighthouse
- Tests d'accessibilité

---

**Bon testing! 🎉**
