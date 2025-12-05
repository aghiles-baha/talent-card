import React, { useState } from 'react';
import { useLocation } from 'wouter';
import useTalentStore from '../store/talentStore';
import { Home, Users, Plus, Award, Search, Menu, X } from 'lucide-react';
import '../styles/Navigation.css';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const currentUser = useTalentStore((state) => state.currentUser);

  const handleNavigation = (path) => {
    setLocation(path);
    setIsOpen(false);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <button 
          className="nav-logo" 
          onClick={() => handleNavigation('/')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Award size={28} className="logo-icon" />
          <span>Carte des Talents</span>
        </button>

        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('/'); }}>
              <Home size={18} />
              <span>Accueil</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('/talents'); }}>
              <Users size={18} />
              <span>Carte des Talents</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('/collaborators'); }}>
              <Search size={18} />
              <span>Trouver un Collaborateur</span>
            </a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('/profile'); }}>
              <Plus size={18} />
              <span>Mon Profil</span>
            </a>
          </li>
          {currentUser?.isAdmin && (
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('/admin'); }}>
                <Award size={18} />
                <span>Admin</span>
              </a>
            </li>
          )}
        </ul>

        <div className="nav-user">
          {currentUser ? (
            <div className="user-info">
              <img src={currentUser.avatar} alt={currentUser.name} className="user-avatar" />
              <span>{currentUser.name}</span>
            </div>
          ) : (
            <button className="login-btn">Se connecter</button>
          )}
        </div>
      </div>
    </nav>
  );
}
