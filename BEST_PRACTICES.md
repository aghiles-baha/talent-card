# 🎓 Meilleures Pratiques - Carte des Talents

## 🏗️ Architecture

### Structure des Composants
```javascript
// ✅ BON: Composants petits et focalisés
function TalentCard({ talent, onClick }) {
  return <div onClick={onClick}>...</div>;
}

// ❌ MAUVAIS: Composant trop gros
function TalentListWithSearch() {
  // 500 lignes mélangées
}
```

### Extraction des Logiques Métier
```javascript
// ✅ BON: Logique dans le store
const searchTalents = useTalentStore((state) => state.searchTalents);

// ❌ MAUVAIS: Logique dans le composant
const results = talents.filter(t => 
  t.skills.includes(query) && t.verified
);
```

## 🎯 Gestion d'État

### Zustand Best Practices
```javascript
// ✅ BON: Sélecteurs spécifiques
const count = useTalentStore((state) => state.talents.length);

// ❌ MAUVAIS: Sélecteur trop large
const { talents, stats, user } = useTalentStore();
```

### Memoization
```javascript
// ✅ BON: Evite les re-renders inutiles
const filteredTalents = useMemo(
  () => searchTalents(query, filters),
  [query, filters]
);

// ❌ MAUVAIS: Recalcule à chaque render
const filteredTalents = searchTalents(query, filters);
```

## 🎨 Styling

### CSS Moderne
```css
/* ✅ BON: Variables CSS */
:root {
  --primary: #2196F3;
}
.button {
  background: var(--primary);
}

/* ❌ MAUVAIS: Hard-coded */
.button {
  background: #2196F3;
  color: #2196F3; /* Duplication */
}
```

### Responsive Design
```css
/* ✅ BON: Mobile-first */
.container {
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .container {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ❌ MAUVAIS: Desktop-first */
@media (max-width: 768px) {
  /* ... */
}
```

## 📱 React Patterns

### Hooks Usage
```javascript
// ✅ BON: Hooks simples et clairs
function Component() {
  const [count, setCount] = useState(0);
  const talents = useTalentStore((state) => state.getAllTalents());
  
  useEffect(() => {
    // Logique
  }, [talents]);
  
  return <div>{count}</div>;
}

// ❌ MAUVAIS: Trop de logique
function Component() {
  const [x, setX] = useState();
  const [y, setY] = useState();
  const [z, setZ] = useState();
  // ...
}
```

### Custom Hooks
```javascript
// ✅ BON: Réutilisable
function useTalentSearch(query, filters) {
  const searchTalents = useTalentStore((state) => state.searchTalents);
  
  return useMemo(
    () => searchTalents(query, filters),
    [query, filters, searchTalents]
  );
}

// Usage
function SearchPage() {
  const results = useTalentSearch(query, filters);
}
```

## 🔍 Performance

### Code Splitting
```javascript
// ✅ BON: Lazy load les pages
const AdminPage = lazy(() => import('./pages/AdminPage'));

<Suspense fallback={<Loading />}>
  <AdminPage />
</Suspense>

// ❌ MAUVAIS: Import tout
import AdminPage from './pages/AdminPage';
```

### Images Optimisées
```javascript
// ✅ BON: Avatar optimisé
<img
  src="avatar.jpg"
  alt="Sophie Martin"
  loading="lazy"
  width="150"
  height="150"
/>

// ❌ MAUVAIS: Pas d'optimisation
<img src="avatar.jpg" />
```

### Lists avec Keys
```javascript
// ✅ BON: Key unique et stable
{talents.map(talent => (
  <TalentCard key={talent.id} talent={talent} />
))}

// ❌ MAUVAIS: Array index
{talents.map((talent, index) => (
  <TalentCard key={index} talent={talent} />
))}
```

## ♿ Accessibilité

### Sémantique HTML
```html
<!-- ✅ BON: Structure claire -->
<nav>
  <ul>
    <li><a href="/">Accueil</a></li>
  </ul>
</nav>

<!-- ❌ MAUVAIS: Pas de sémantique -->
<div className="nav">
  <div onClick={navigate}></div>
</div>
```

### ARIA Labels
```javascript
// ✅ BON: Descriptions explicites
<button aria-label="Filtrer les talents">
  <Filter size={18} />
</button>

// ❌ MAUVAIS: Pas de label
<button><Filter size={18} /></button>
```

### Contraste et Couleurs
```css
/* ✅ BON: Bon contraste WCAG AA */
.text {
  color: #212121; /* Noir */
  background: white; /* Ratio 16:1 */
}

/* ❌ MAUVAIS: Faible contraste */
.text {
  color: #757575; /* Gris */
  background: white; /* Ratio 5:1 */
}
```

## 🔐 Sécurité

### Validation des Données
```javascript
// ✅ BON: Validez tout
function addTalent(data) {
  if (!data.name || !data.email) {
    throw new Error('Données invalides');
  }
  // ...
}

// ❌ MAUVAIS: Trust user input
function addTalent(data) {
  useTalentStore.getState().addTalent(data);
}
```

### Pas de Secrets en Frontend
```javascript
// ✅ BON: Utilisez les variables d'env
const API_URL = import.meta.env.VITE_API_URL;

// ❌ MAUVAIS: Hard-coded
const API_URL = 'https://secret-api.com';
```

## 📝 Code Quality

### Nommage Clair
```javascript
// ✅ BON: Clair et explicite
const isVerifiedTalent = talent.verified;
const handleTalentVerification = (id) => { };
const COLLABORATION_TYPES = ['Mentoring'];

// ❌ MAUVAIS: Ambigu
const v = talent.verified;
const handle = (id) => { };
const types = ['Mentoring'];
```

### Pas de Magic Numbers
```javascript
// ✅ BON: Constantes nommées
const MAX_SKILLS = 50;
const CARD_HEIGHT = 350;

if (skills.length > MAX_SKILLS) { }
style={{ height: `${CARD_HEIGHT}px` }}

// ❌ MAUVAIS: Magic numbers
if (skills.length > 50) { }
style={{ height: '350px' }}
```

### Comments Utiles
```javascript
// ✅ BON: Explique le POURQUOI
// Utilise useMemo pour éviter les re-calculs
// coûteux quand query/filters changent
const results = useMemo(
  () => search(query, filters),
  [query, filters]
);

// ❌ MAUVAIS: Redondant
// Recherche les talents
const results = searchTalents(query, filters);
```

## 🧪 Testing

### Test Driven Development (TDD)
```javascript
// ✅ BON: Écrire les tests d'abord
describe('searchTalents', () => {
  it('devrait retourner les talents React', () => {
    const results = searchTalents('React', {});
    expect(results).toHaveLength(1);
  });
});

// Puis l'implémentation
```

## 🐛 Débogage

### Console Smart
```javascript
// ✅ BON: Messages utiles et groupés
console.group('Talent Search');
console.log('Query:', query);
console.log('Results:', results);
console.groupEnd();

// ❌ MAUVAIS: Spam
console.log(data);
console.log('ok');
console.log('test');
```

### React DevTools
1. Installez l'extension
2. Inspectez la hiérarchie des composants
3. Modifiez l'état en live
4. Profilez les performances

## 📚 Conventions du Projet

### Fichiers
- Pages: `PascalCase` + Page suffixe
- Composants: `PascalCase`
- Hooks: `camelCase` + use préfixe
- Utils: `camelCase`
- Styles: `camelCase` + `.css`

### Git Commits
```
feat: Ajouter recherche avancée
fix: Corriger le bug du filtre
docs: Mettre à jour README
style: Formater le code
refactor: Restructurer les composants
perf: Optimiser la recherche
test: Ajouter les tests
```

### Pull Requests
```markdown
## Description
Brève description de la PR

## Type de changement
- [ ] Bug fix
- [ ] Nouvelle fonctionnalité
- [ ] Breaking change

## Comment tester?
Étapes pour tester...

## Checklist
- [ ] Code suivant les conventions
- [ ] Tests écrits
- [ ] Pas d'erreurs console
- [ ] Responsive testé
```

## 📊 Performance Budgets

### Pages
- Accueil: < 100kb
- Talents: < 150kb
- Profil: < 100kb
- Admin: < 120kb

### Interactions
- Recherche: < 50ms
- Navigation: < 100ms
- Modal ouverture: < 200ms

## 🚀 Deployment Checklist

- [ ] Tous les tests passent
- [ ] Pas de console.log()
- [ ] Lint check réussi
- [ ] Build sans erreurs
- [ ] Lighthouse score > 90
- [ ] Mobile testé
- [ ] Cross-browser testé
- [ ] Liens vérifiés
- [ ] SEO optimisé
- [ ] Variables d'env configurées

## 🔄 Code Review

### Points à Vérifier
- ✅ Logique correcte
- ✅ Pas de duplication
- ✅ Performance acceptable
- ✅ Sécurité OK
- ✅ Tests présents
- ✅ Documentation
- ✅ Style du code
- ✅ Pas de breaking changes

## 📖 Documentation

### Chaque Feature Devrait Avoir
- ✅ Code bien commenté
- ✅ README dans le dossier
- ✅ Exemples d'utilisation
- ✅ Cas d'erreur documentés
- ✅ Dépendances listées

### Exemple
```javascript
/**
 * Recherche les talents selon critères
 * @param {string} query - Texte de recherche
 * @param {Object} filters - Options de filtrage
 * @returns {Array} Talents correspondants
 * @example
 * searchTalents('React', { skills: ['React'] })
 */
function searchTalents(query, filters) {
  // ...
}
```

---

**Ces pratiques assurent un code de qualité professionnelle!** 🎯
