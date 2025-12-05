import React, { useState, useEffect } from 'react';
import useTalentStore from '../store/talentStore';
import SearchBar from '../components/SearchBar';
import TalentCard from '../components/TalentCard';
import { MessageCircle, Heart } from 'lucide-react';
import '../styles/CollaboratorsPage.css';

export default function CollaboratorsPage() {
  const [searchResults, setSearchResults] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedTalent, setSelectedTalent] = useState(null);
  const talents = useTalentStore((state) => state.talents);

  // Initialize and update search results when talents change
  useEffect(() => {
    setSearchResults(talents);
  }, [talents]);

  const handleSearch = (query, filters) => {
    const results = useTalentStore.getState().searchTalents(query, filters);
    setSearchResults(results);
  };

  const toggleFavorite = (talentId) => {
    setFavorites((prev) =>
      prev.includes(talentId) ? prev.filter(id => id !== talentId) : [...prev, talentId]
    );
  };

  return (
    <div className="collaborators-page">
      <div className="page-header">
        <h1>Trouver un Collaborateur</h1>
        <p>Connectez-vous avec les talents idéaux pour vos projets</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className="collaborators-container">
        <div className="results-count">
          {searchResults.length > 0 ? (
            <p>
              {searchResults.length} talent{searchResults.length > 1 ? 's' : ''} trouvé
              {searchResults.length > 1 ? 's' : ''}
            </p>
          ) : (
            <p>Aucun collaborateur ne correspond à votre recherche</p>
          )}
        </div>

        {searchResults.length > 0 && (
          <div className="collaborators-grid">
            {searchResults.map((talent) => (
              <div key={talent.id} className="collaborator-wrapper">
                <TalentCard
                  talent={talent}
                  onClick={() => setSelectedTalent(talent)}
                />

                <div className="collaborator-actions">
                  <button
                    className="action-btn contact"
                    title="Contacter"
                    onClick={() => alert(`Contacter ${talent.name}`)}
                  >
                    <MessageCircle size={18} />
                    <span>Contacter</span>
                  </button>
                  <button
                    className={`action-btn favorite ${
                      favorites.includes(talent.id) ? 'active' : ''
                    }`}
                    title="Ajouter en favoris"
                    onClick={() => toggleFavorite(talent.id)}
                  >
                    <Heart size={18} />
                    <span>{favorites.includes(talent.id) ? 'Favori' : 'Ajouter'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal pour voir le profil détaillé */}
      {selectedTalent && (
        <div className="modal-overlay" onClick={() => setSelectedTalent(null)}>
          <div className="modal-content-large" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedTalent(null)}
            >
              ✕
            </button>

            <div className="modal-full">
              <div className="modal-sidebar">
                <img src={selectedTalent.avatar} alt={selectedTalent.name} />
                <h2>{selectedTalent.name}</h2>
                <p className="title">{selectedTalent.title}</p>
                {selectedTalent.verified && (
                  <span className="verified-badge">✓ Talent Vérifiés</span>
                )}

                <div className="modal-actions">
                  <button className="btn btn-primary">
                    <MessageCircle size={18} /> Contacter
                  </button>
                  <button className="btn btn-secondary">
                    <Heart size={18} /> Ajouter en favoris
                  </button>
                </div>
              </div>

              <div className="modal-main">
                <section>
                  <h3>À propos</h3>
                  <p>{selectedTalent.bio}</p>
                </section>

                {selectedTalent.passions && (
                  <section>
                    <h3>Passions</h3>
                    <p>{selectedTalent.passions}</p>
                  </section>
                )}

                {selectedTalent.skills && selectedTalent.skills.length > 0 && (
                  <section>
                    <h3>Compétences</h3>
                    <div className="skills-grid">
                      {selectedTalent.skills.map((skill, i) => (
                        <span key={i} className="skill-badge-large">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {selectedTalent.languages && selectedTalent.languages.length > 0 && (
                  <section>
                    <h3>Langues</h3>
                    <div className="languages-grid">
                      {selectedTalent.languages.map((lang, i) => (
                        <span key={i} className="language-badge-large">
                          🌍 {lang}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {selectedTalent.projects && selectedTalent.projects.length > 0 && (
                  <section>
                    <h3>Projets</h3>
                    <div className="projects-showcase">
                      {selectedTalent.projects.map((project, i) => (
                        <div key={i} className="project-showcase">
                          <h4>{project.title}</h4>
                          <p>{project.description}</p>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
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
                    <h3>À la recherche de</h3>
                    <ul className="collaboration-list">
                      {selectedTalent.collaboration.map((item, i) => (
                        <li key={i}>✓ {item}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
