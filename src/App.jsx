import React, { useEffect, useState } from 'react';
import { Router, useLocation } from 'wouter';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import TalentsPage from './pages/TalentsPage';
import ProfilePage from './pages/ProfilePage';
import CollaboratorsPage from './pages/CollaboratorsPage';
import AdminPage from './pages/AdminPage';
import useTalentStore from './store/talentStore';
import './styles/global.css';

function AppContent() {
  const [location] = useLocation();
  const [mounted, setMounted] = useState(false);

  // Initialize store with demo data
  useEffect(() => {
    const addTalent = useTalentStore.getState().addTalent;
    const setCurrentUser = useTalentStore.getState().setCurrentUser;

    // Demo talents
    const demoTalents = [
      {
        name: 'Sophie Martin',
        email: 'sophie@example.com',
        title: 'Développeuse Full Stack',
        bio: 'Passionnée par React et Node.js avec 5 ans d\'expérience. Spécialisée dans les applications web modernes.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie',
        skills: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker'],
        languages: ['Français', 'Anglais', 'Espagnol'],
        projects: [
          { title: 'AppBudget', description: 'Application de gestion budgétaire', link: '#' },
          { title: 'CollabHub', description: 'Plateforme collaborative', link: '#' },
        ],
        collaboration: ['Mentoring', 'Partenariats', 'Co-création'],
        passions: 'Tech, Entreprise, Développement personnel',
        verified: true,
      },
      {
        name: 'Marc Dupont',
        email: 'marc@example.com',
        title: 'Designer UX/UI',
        bio: 'Créateur d\'interfaces innovantes et accessibles. Experts en design thinking et prototypage.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marc',
        skills: ['Figma', 'Prototypage', 'UX Research', 'Design System', 'Illustrator'],
        languages: ['Français', 'Anglais'],
        projects: [
          { title: 'Design Portfolio', description: 'Portfolio personnel', link: '#' },
        ],
        collaboration: ['Aide sur des projets', 'Freelance', 'Partenariats'],
        passions: 'Design, Art numérique, Innovation',
        verified: true,
      },
      {
        name: 'Amira Kadri',
        email: 'amira@example.com',
        title: 'Data Scientist',
        bio: 'Spécialisée en machine learning et analyse de données. Passionnée par IA et insights données.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amira',
        skills: ['Python', 'TensorFlow', 'Data Analysis', 'SQL', 'Statistics'],
        languages: ['Français', 'Anglais', 'Arabe'],
        projects: [
          { title: 'ML Model', description: 'Modèle prédictif', link: '#' },
        ],
        collaboration: ['Mentoring', 'Co-création'],
        passions: 'IA, Science des données, Innovation',
        verified: true,
      },
      {
        name: 'Jean Leclerc',
        email: 'jean@example.com',
        title: 'Chef de Projet Digital',
        bio: 'Gestionnaire de projets agiles avec expertise en transformation digitale.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jean',
        skills: ['Agile', 'Scrum', 'Management', 'Leadership', 'Stratégie'],
        languages: ['Français', 'Anglais', 'Allemand'],
        projects: [],
        collaboration: ['Aide sur des projets', 'Mentoring', 'Partenariats'],
        passions: 'Gestion de projet, Leadership, Transformation',
        verified: false,
      },
      {
        name: 'Lisa Chen',
        email: 'lisa@example.com',
        title: 'Growth Marketer',
        bio: 'Experte en growth marketing et stratégie digitale. Passion pour l\'acquisition et la rétention.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
        skills: ['Marketing Digital', 'Growth Hacking', 'Analytics', 'SEO', 'Social Media'],
        languages: ['Français', 'Anglais', 'Chinois'],
        projects: [
          { title: 'Growth Strategy', description: 'Stratégie de croissance', link: '#' },
        ],
        collaboration: ['Freelance', 'Partenariats', 'Co-création'],
        passions: 'Marketing, Entrepreneuriat, Startup',
        verified: true,
      },
      {
        name: 'Ahmed Hassan',
        email: 'ahmed@example.com',
        title: 'DevOps Engineer',
        bio: 'Spécialiste infrastructure et automatisation. Passionné par les technologies cloud.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
        skills: ['Kubernetes', 'AWS', 'Docker', 'CI/CD', 'Terraform'],
        languages: ['Français', 'Anglais', 'Arabe'],
        projects: [],
        collaboration: ['Aide sur des projets', 'Mentoring'],
        passions: 'Cloud, Infrastructure, Automatisation',
        verified: true,
      },
    ];

    // Add demo talents
    demoTalents.forEach((talent) => {
      addTalent(talent);
    });

    // Set current user
    setCurrentUser({
      name: 'Utilisateur Demo',
      email: 'user@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
      isAdmin: false,
    });

    setMounted(true);
  }, []);

  const renderPage = () => {
    switch (location) {
      case '/':
        return <HomePage />;
      case '/talents':
        return <TalentsPage />;
      case '/profile':
        return <ProfilePage />;
      case '/collaborators':
        return <CollaboratorsPage />;
      case '/admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  if (!mounted) return null;

  return (
    <div className="app">
      <Navigation />
      <main className="main-content">{renderPage()}</main>
      <footer className="app-footer">
        <p>© 2025 Carte des Talents - Plateforme de Talents du Défi National</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
