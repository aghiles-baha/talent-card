# 📡 API Documentation - Carte des Talents

## 🔄 Zustand Store API

Le cœur de la gestion d'état se trouve dans `src/store/talentStore.js`

### Initialisation

```javascript
import useTalentStore from '../store/talentStore';

// Dans un composant React
const talents = useTalentStore((state) => state.getAllTalents());
```

## 📝 Talents Management

### `addTalent(talent: Object)`
Ajoute ou met à jour un talent

```javascript
const addTalent = useTalentStore((state) => state.addTalent);

addTalent({
  name: 'Jean Dupont',
  email: 'jean@example.com',
  title: 'Développeur React',
  bio: 'Spécialisé en React et Node.js',
  avatar: 'https://...',
  skills: ['React', 'Node.js', 'JavaScript'],
  languages: ['Français', 'Anglais'],
  projects: [
    {
      title: 'E-commerce Platform',
      description: 'Plateforme de vente en ligne',
      link: 'https://example.com'
    }
  ],
  collaboration: ['Mentoring', 'Partenariats'],
  passions: 'Tech, Innovation, Entrepreneuriat',
  verified: false
});
```

### `deleteTalent(id: string)`
Supprime un talent par son ID

```javascript
const deleteTalent = useTalentStore((state) => state.deleteTalent);
deleteTalent('123456789');
```

### `getAllTalents(): Talent[]`
Retourne tous les talents

```javascript
const getAllTalents = useTalentStore((state) => state.getAllTalents);
const talents = getAllTalents();
```

## 🔍 Recherche et Filtrage

### `searchTalents(query: string, filters: Object): Talent[]`
Recherche des talents avec filtres

```javascript
const searchTalents = useTalentStore((state) => state.searchTalents);

const results = searchTalents('React', {
  skills: ['JavaScript', 'Node.js'],
  languages: ['Français', 'Anglais'],
  verifiedOnly: false,
  collaborationType: 'Partenariats'
});
```

**Paramètres:**
- `query` (string): Texte de recherche
- `filters` (object):
  - `skills` (string[]): Compétences à filtrer
  - `languages` (string[]): Langues à filtrer
  - `verifiedOnly` (boolean): Talents vérifiés uniquement
  - `collaborationType` (string): Type de collaboration

**Retour:**
- Tableau de talents correspondant aux critères

## ✅ Vérification des Talents

### `verifyTalent(id: string, verified: boolean)`
Vérifie ou rejette un talent

```javascript
const verifyTalent = useTalentStore((state) => state.verifyTalent);

// Approuver
verifyTalent('123456789', true);

// Rejeter
verifyTalent('123456789', false);
```

## 👤 Gestion de l'Utilisateur

### `setCurrentUser(user: Object)`
Définit l'utilisateur actuellement connecté

```javascript
const setCurrentUser = useTalentStore((state) => state.setCurrentUser);

setCurrentUser({
  name: 'Sophie Martin',
  email: 'sophie@example.com',
  avatar: 'https://...',
  isAdmin: false
});
```

### `currentUser: Object | null`
État de l'utilisateur actuel

```javascript
const currentUser = useTalentStore((state) => state.currentUser);

if (currentUser) {
  console.log(currentUser.name);
}
```

## 📊 Statistiques

### `getStats(): Stats`
Retourne les statistiques globales

```javascript
const getStats = useTalentStore((state) => state.getStats);
const stats = getStats();

console.log(stats);
// {
//   totalTalents: 6,
//   verifiedTalents: 5,
//   skills: [
//     { name: 'React', count: 3 },
//     { name: 'Python', count: 2 }
//   ],
//   languages: [
//     { name: 'Français', count: 6 },
//     { name: 'Anglais', count: 5 }
//   ]
// }
```

## 🏗️ Structure d'un Talent

```typescript
interface Talent {
  id: string;                    // ID unique (généré automatiquement)
  name: string;                  // Nom complet
  email: string;                 // Email
  title: string;                 // Titre professionnel
  bio: string;                   // Biographie
  avatar: string;                // URL de l'avatar
  skills: string[];              // Liste des compétences
  languages: string[];           // Langues parlées
  projects: Project[];           // Projets personnels
  collaboration: string[];       // Ce qu'il cherche
  passions: string;              // Passions/intérêts
  verified: boolean;             // Vérification
  verifiedDate?: string;         // Date de vérification
}

interface Project {
  title: string;                 // Titre du projet
  description: string;           // Description
  link?: string;                 // Lien vers le projet
}
```

## 📦 Types de Collaboration

```javascript
const collaborationTypes = [
  'Aide sur des projets',
  'Mentoring',
  'Partenariats',
  'Freelance',
  'Stage',
  'Co-création'
];
```

## 💾 Données Persistantes

### Actuellement (Développement)
Les données sont stockées en mémoire dans Zustand et se réinitialisent au rechargement.

### Pour Production
Remplacez le store Zustand par une API réelle :

```javascript
// Exemple avec Firebase
const addTalent = async (talent) => {
  const docRef = await addDoc(collection(db, "talents"), talent);
  return docRef.id;
};
```

## 🔗 Intégration dans les Composants

### Exemple 1: Afficher tous les talents
```javascript
import useTalentStore from '../store/talentStore';

function TalentList() {
  const talents = useTalentStore((state) => state.getAllTalents());

  return (
    <div>
      {talents.map(talent => (
        <div key={talent.id}>{talent.name}</div>
      ))}
    </div>
  );
}
```

### Exemple 2: Rechercher des talents
```javascript
import useTalentStore from '../store/talentStore';

function SearchTalents() {
  const [query, setQuery] = useState('');
  const searchTalents = useTalentStore((state) => state.searchTalents);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    const results = searchTalents(e.target.value, {
      skills: [],
      languages: [],
      verifiedOnly: false
    });
    console.log(results);
  };

  return <input onChange={handleSearch} />;
}
```

### Exemple 3: Vérifier un talent (Admin)
```javascript
import useTalentStore from '../store/talentStore';

function AdminApproval({ talentId }) {
  const verifyTalent = useTalentStore((state) => state.verifyTalent);

  const handleApprove = () => {
    verifyTalent(talentId, true);
  };

  return <button onClick={handleApprove}>Approuver</button>;
}
```

## 🚀 Migration vers une Vraie API

### Étape 1: Créer une API Backend
```javascript
// Exemple avec Express.js
app.post('/api/talents', async (req, res) => {
  const talent = await Talent.create(req.body);
  res.json(talent);
});

app.get('/api/talents', async (req, res) => {
  const talents = await Talent.find();
  res.json(talents);
});
```

### Étape 2: Mettre à jour le Store
```javascript
const addTalent = async (talent) => {
  const response = await fetch('/api/talents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(talent)
  });
  return response.json();
};
```

## 🔐 Sécurité à Implémenter

- ✅ Authentification (JWT, OAuth2)
- ✅ Autorisation (Admin vs User)
- ✅ Validation des données
- ✅ CORS
- ✅ Rate limiting
- ✅ Hachage des mots de passe

## 📝 Exemple d'Utilisation Complète

```javascript
import useTalentStore from '../store/talentStore';
import { useState } from 'react';

function TalentManagement() {
  const [query, setQuery] = useState('');
  const addTalent = useTalentStore((state) => state.addTalent);
  const searchTalents = useTalentStore((state) => state.searchTalents);
  const verifyTalent = useTalentStore((state) => state.verifyTalent);
  const deleteTalent = useTalentStore((state) => state.deleteTalent);
  const getStats = useTalentStore((state) => state.getStats);

  // Ajouter un talent
  const handleAdd = () => {
    addTalent({
      name: 'Nouveau Talent',
      email: 'new@example.com',
      title: 'Developer',
      bio: 'Description',
      avatar: 'https://...',
      skills: ['JavaScript'],
      languages: ['French'],
      projects: [],
      collaboration: [],
      verified: false
    });
  };

  // Rechercher
  const results = searchTalents(query, {
    skills: [],
    languages: [],
    verifiedOnly: false
  });

  // Afficher les stats
  const stats = getStats();

  return (
    <div>
      <button onClick={handleAdd}>Ajouter</button>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Rechercher..."
      />
      <p>{stats.totalTalents} talents, {stats.verifiedTalents} vérifiés</p>
      {results.map(talent => (
        <div key={talent.id}>
          {talent.name}
          <button onClick={() => verifyTalent(talent.id, true)}>
            Vérifier
          </button>
          <button onClick={() => deleteTalent(talent.id)}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}
```

## 🎯 Best Practices

1. **Sélecteurs spécifiques**: Ne sélectionnez que ce dont vous avez besoin
   ```javascript
   const names = useTalentStore((state) => 
     state.getAllTalents().map(t => t.name)
   );
   ```

2. **Memoization**: Utilisez `useMemo` pour les calculs lourds
   ```javascript
   const filtered = useMemo(() => 
     searchTalents(query, filters),
     [query, filters]
   );
   ```

3. **Éviter les re-renders**: Créez des composants séparés
   ```javascript
   const TalentItem = ({ talent }) => { /* ... */ };
   ```

---

**L'API Zustand est simple, efficace et facile à étendre!** 🚀
