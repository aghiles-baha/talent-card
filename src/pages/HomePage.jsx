import React from 'react';
import { useLocation } from 'wouter';
import { ArrowRight, Users, Target, Award, Zap } from 'lucide-react';
import StatsPanel from '../components/StatsPanel';
import '../styles/HomePage.css';

export default function HomePage() {
  const [location, setLocation] = useLocation();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenue sur la Carte des Talents</h1>
          <p>
            Découvrez, partagez et explorez les talents d'une communauté engagée.
            Connectez-vous avec les meilleurs talents pour vos projets et collaborations.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => setLocation('/talents')}
            >
              Découvrir les talents <ArrowRight size={18} />
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => setLocation('/profile')}
            >
              Créer mon profil
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-cards">
            <div className="card-1">💼 Compétences</div>
            <div className="card-2">🌍 Langues</div>
            <div className="card-3">📚 Projets</div>
            <div className="card-4">🤝 Collaborations</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <h2>Notre Communauté</h2>
        <StatsPanel />
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Pourquoi Carte des Talents ?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <Users size={40} className="feature-icon" />
            <h3>Réseau Connecté</h3>
            <p>
              Connectez-vous avec des talents du monde entier qui partagent vos intérêts et
              objectifs
            </p>
          </div>

          <div className="feature-card">
            <Target size={40} className="feature-icon" />
            <h3>Collaborations Ciblées</h3>
            <p>
              Trouvez les collaborateurs parfaits pour vos projets avec notre système de
              recherche avancée
            </p>
          </div>

          <div className="feature-card">
            <Award size={40} className="feature-icon" />
            <h3>Talents Vérifiés</h3>
            <p>
              Tous les profils sont vérifiés par notre équipe pour garantir la qualité et la
              confiance
            </p>
          </div>

          <div className="feature-card">
            <Zap size={40} className="feature-icon" />
            <h3>Visualisation Intuitive</h3>
            <p>
              Explorez les talents à travers des cartes interactives et des nuages de
              compétences
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <h2>Notre Communauté</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h4>1000+</h4>
            <p>Talents Actifs</p>
          </div>
          <div className="stat-card">
            <h4>50+</h4>
            <p>Compétences Différentes</p>
          </div>
          <div className="stat-card">
            <h4>30+</h4>
            <p>Langues Parlées</p>
          </div>
          <div className="stat-card">
            <h4>500+</h4>
            <p>Collaborations Réussies</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Prêt à rejoindre notre communauté ?</h2>
        <p>
          Créez votre profil aujourd'hui et commencez à explorer les opportunités de
          collaboration
        </p>
        <a href="/profile" className="btn btn-primary btn-large">
          Commencer maintenant
        </a>
      </section>
    </div>
  );
}
