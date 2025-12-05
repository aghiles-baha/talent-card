
# Deploiement - Carte des Talents

## 🚀 Options de Déploiement

### 1. Vercel (Recommandé - le plus simple)

#### Prérequis
- Compte Vercel (gratuit)
- Repository GitHub

#### Étapes
1. Poussez votre code sur GitHub
2. Allez sur [vercel.com](https://vercel.com)
3. Cliquez sur "New Project"
4. Sélectionnez votre repository
5. Configurez les variables d'environnement (si besoin)
6. Cliquez sur "Deploy"

#### Configuration (.vercelrc optionnel)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### 2. Netlify

#### Prérequis
- Compte Netlify (gratuit)
- Repository GitHub

#### Étapes
1. Poussez votre code sur GitHub
2. Allez sur [netlify.com](https://netlify.com)
3. Cliquez sur "New site from Git"
4. Connectez votre GitHub
5. Sélectionnez le repository
6. Configurez:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Cliquez sur "Deploy site"

#### netlify.toml
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. Docker (Production sur votre serveur)

#### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

#### Build et Run
```bash
docker build -t carte-talents .
docker run -p 3000:3000 carte-talents
```

### 4. GitHub Pages (Gratuit mais avec limitations)

#### Étapes
1. Modifiez `vite.config.js`:
```javascript
export default {
  base: '/carte-talents/', // Remplacez par votre repo
}
```

2. Créez `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### 5. Amazon Amplify

#### Étapes
1. Installez Amplify CLI: `npm install -g @aws-amplify/cli`
2. Configurez: `amplify configure`
3. Initialisez: `amplify init`
4. Déployez: `amplify publish`

### 6. AWS S3 + CloudFront

#### Étapes
1. Créez un bucket S3
2. Uploadez le contenu de `dist/`
3. Configurez S3 pour l'hébergement web
4. Créez une distribution CloudFront
5. Pointez votre domaine vers CloudFront

## 🔧 Variables d'Environnement

### Créez `.env` (développement)
```env
VITE_API_URL=http://localhost:3000
VITE_ENV=development
```

### Créez `.env.production`
```env
VITE_API_URL=https://api.example.com
VITE_ENV=production
```

### Utilisez dans le code
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 📊 Performance & Optimisation

### Analyse de Bundle
```bash
npm run build -- --analyze
```

### Recommandations
1. Lazy load les composants
2. Compressez les images
3. Minifiez CSS et JS
4. Utilisez un CDN
5. Activez le gzip

### vite.config.js optimisé
```javascript
export default {
  build: {
    target: 'ES2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom']
        }
      }
    }
  }
}
```

## 🔐 Sécurité

### Headers de Sécurité (vercel.json)
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

### HTTPS
Tous les déploiements ci-dessus supportent HTTPS par défaut.

## 📈 Monitoring

### Sentry (Error Tracking)
```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.VITE_ENV,
});
```

### Google Analytics
```bash
npm install react-ga4
```

```javascript
import GA4React from "react-ga4";

GA4React.initialize([
  {
    trackingId: "G-XXXXX"
  }
]);
```

## 🚀 CI/CD Pipeline

### GitHub Actions
```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run lint
      - run: npm run build
      - run: npm run test (si tests disponibles)
      
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install && npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📝 Pre-deployment Checklist

- [ ] Tous les tests passent
- [ ] Pas de console.log()
- [ ] Pas de TODO comments
- [ ] Lighthouse score > 90
- [ ] Performance testée
- [ ] Liens cassés vérifiés
- [ ] Responsive design testé
- [ ] SEO optimisé
- [ ] Variables d'env configurées
- [ ] Secrets sécurisés

## 🔍 Post-deployment

### Monitoring
- Vérifiez les logs d'erreurs
- Monitez les performances
- Testez les fonctionnalités principales
- Vérifiez la base de données

### Maintenance
- Mettez à jour les dépendances régulièrement
- Surveille les alertes de sécurité
- Optimisez les performances
- Corrigez les bugs signalés

## 🎯 Recommandation

**Pour un déploiement rapide et simple: Vercel**
- Configuration automatique
- Performance optimale
- Déploiement en 1 clic
- Support gratuit

## 📞 Support Déploiement

- **Vercel**: [docs.vercel.com](https://docs.vercel.com)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Docker**: [docker.com](https://docker.com)
- **AWS**: [aws.amazon.com](https://aws.amazon.com)

---

**Prêt à déployer votre plateforme?** 🚀
