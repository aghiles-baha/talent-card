import React, { useState, useMemo, useEffect } from 'react';
import useTalentStore from '../store/talentStore';
import SearchBar from '../components/SearchBar';
import TalentCard from '../components/TalentCard';
import SkillsCloud from '../components/SkillsCloud';
import InteractiveMap from '../components/InteractiveMap';
import { Eye, EyeOff } from 'lucide-react';
import '../styles/TalentsPage.css';

export default function TalentsPage() {
  const [viewMode, setViewMode] = useState('cards'); // cards, cloud, map
  const [selectedTalent, setSelectedTalent] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const talents = useTalentStore((state) => state.talents);

  // Initialize and update search results when talents change
  useEffect(() => {
    setSearchResults(talents);
  }, [talents]);

  const handleSearch = (query, filters) => {
    const results = useTalentStore.getState().searchTalents(query, filters);
    setSearchResults(results);
  };

  return (
    <div className="talents-page">
      <div className="page-header">
        <h1>Carte des Talents</h1>
        <p>Explorez et découvrez les talents incroyables de notre communauté</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className="view-controls">
        <button
          className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
          onClick={() => setViewMode('cards')}
          title="Vue grille"
        >
          <Eye size={18} /> Cartes
        </button>
        <button
          className={`view-btn ${viewMode === 'cloud' ? 'active' : ''}`}
          onClick={() => setViewMode('cloud')}
          title="Vue nuage"
        >
          ☁ Nuage
        </button>
        <button
          className={`view-btn ${viewMode === 'map' ? 'active' : ''}`}
          onClick={() => setViewMode('map')}
          title="Vue carte interactive"
        >
          🗺 Carte
        </button>
      </div>

      {viewMode === 'cards' && (
        <div className="talents-container">
          {searchResults.length > 0 ? (
            <div className="talents-grid">
              {searchResults.map((talent) => (
                <TalentCard
                  key={talent.id}
                  talent={talent}
                  onClick={() => setSelectedTalent(talent)}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>Aucun talent ne correspond à votre recherche.</p>
              <p>Essayez d'ajuster vos filtres ou créez votre propre profil !</p>
            </div>
          )}
        </div>
      )}

      {viewMode === 'cloud' && (
        <div className="talents-container">
          <SkillsCloud talents={searchResults} />
        </div>
      )}

      {viewMode === 'map' && (
        <div className="talents-container">
          <InteractiveMap talents={searchResults} />
        </div>
      )}

      {/* Modal pour voir le profil détaillé */}
      {selectedTalent && (
        <div className="modal-overlay" onClick={() => setSelectedTalent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedTalent(null)}
            >
              ✕
            </button>

            <div className="modal-header">
              <img src={selectedTalent.avatar} alt={selectedTalent.name} />
              <div>
                <h2>{selectedTalent.name}</h2>
                <p>{selectedTalent.title}</p>
                {selectedTalent.verified && (
                  <span className="verified-badge">✓ Talent Vérifiés</span>
                )}
              </div>
            </div>

            <div className="modal-body">
              <section>
                <h3>À propos</h3>
                <p>{selectedTalent.bio}</p>
              </section>

              {selectedTalent.skills && selectedTalent.skills.length > 0 && (
                <section>
                  <h3>Compétences</h3>
                  <div className="skills-list">
                    {selectedTalent.skills.map((skill, i) => (
                      <span key={i} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {selectedTalent.languages && selectedTalent.languages.length > 0 && (
                <section>
                  <h3>Langues</h3>
                  <div className="languages-list">
                    {selectedTalent.languages.map((lang, i) => (
                      <span key={i} className="language-badge">
                        {lang}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {selectedTalent.projects && selectedTalent.projects.length > 0 && (
                <section>
                  <h3>Projets</h3>
                  <div className="projects-list">
                    {selectedTalent.projects.map((project, i) => (
                      <div key={i} className="project-item">
                        <h4>{project.title}</h4>
                        <p>{project.description}</p>
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            Voir le projet →
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {selectedTalent.collaboration && selectedTalent.collaboration.length > 0 && (
                <section>
                  <h3>Cherche</h3>
                  <p>{selectedTalent.collaboration.join(', ')}</p>
                </section>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary">Contacter</button>
              <button className="btn btn-secondary">Ajouter en favoris</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
