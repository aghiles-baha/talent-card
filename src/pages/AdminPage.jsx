import React, { useState, useEffect, useMemo } from 'react';
import useTalentStore from '../store/talentStore';
import { Check, X, Eye } from 'lucide-react';
import '../styles/AdminPage.css';

export default function AdminPage() {
  const talents = useTalentStore((state) => state.talents);
  const verifyTalent = useTalentStore((state) => state.verifyTalent);
  const [filter, setFilter] = useState('pending'); // pending, verified, all
  const [selectedTalent, setSelectedTalent] = useState(null);

  const filteredTalents = useMemo(() => talents.filter((talent) => {
    if (filter === 'pending') return !talent.verified;
    if (filter === 'verified') return talent.verified;
    return true;
  }), [talents, filter]);

  const handleVerify = (talentId) => {
    verifyTalent(talentId, true);
    alert('Talent vérifié avec succès !');
  };

  const handleReject = (talentId) => {
    verifyTalent(talentId, false);
    alert('Talent rejeté.');
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Tableau de Bord Admin</h1>
        <p>Gérez et vérifiez les talents de la plateforme</p>
      </div>

      <div className="admin-container">
        {/* Statistiques */}
        <section className="admin-stats">
          <div className="stat">
            <h4>Total Talents</h4>
            <p className="stat-number">{talents.length}</p>
          </div>
          <div className="stat">
            <h4>En attente</h4>
            <p className="stat-number">{talents.filter(t => !t.verified).length}</p>
          </div>
          <div className="stat">
            <h4>Vérifiés</h4>
            <p className="stat-number">{talents.filter(t => t.verified).length}</p>
          </div>
        </section>

        {/* Filtres */}
        <div className="admin-filters">
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            En attente
          </button>
          <button
            className={`filter-btn ${filter === 'verified' ? 'active' : ''}`}
            onClick={() => setFilter('verified')}
          >
            Vérifiés
          </button>
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tous
          </button>
        </div>

        {/* Liste des talents */}
        <div className="talents-table">
          <table>
            <thead>
              <tr>
                <th>Profil</th>
                <th>Compétences</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTalents.map((talent) => (
                <tr key={talent.id} className={talent.verified ? 'verified' : ''}>
                  <td>
                    <div className="talent-info">
                      <img src={talent.avatar} alt={talent.name} />
                      <div>
                        <strong>{talent.name}</strong>
                        <p>{talent.title}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="skills-preview">
                      {talent.skills?.slice(0, 3).map((skill, i) => (
                        <span key={i} className="skill-tag-small">
                          {skill}
                        </span>
                      ))}
                      {talent.skills?.length > 3 && (
                        <span className="skill-tag-small more">
                          +{talent.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${talent.verified ? 'verified' : 'pending'}`}>
                      {talent.verified ? '✓ Vérifié' : '⏳ En attente'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-small btn-view"
                        onClick={() => setSelectedTalent(talent)}
                        title="Voir le détail"
                      >
                        <Eye size={16} />
                      </button>
                      {!talent.verified && (
                        <>
                          <button
                            className="btn-small btn-approve"
                            onClick={() => handleVerify(talent.id)}
                            title="Vérifier"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            className="btn-small btn-reject"
                            onClick={() => handleReject(talent.id)}
                            title="Rejeter"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal détail */}
      {selectedTalent && (
        <div className="modal-overlay" onClick={() => setSelectedTalent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedTalent(null)}
            >
              ✕
            </button>

            <div className="admin-modal-header">
              <img src={selectedTalent.avatar} alt={selectedTalent.name} />
              <div>
                <h2>{selectedTalent.name}</h2>
                <p>{selectedTalent.title}</p>
                <span className={`status-badge ${selectedTalent.verified ? 'verified' : 'pending'}`}>
                  {selectedTalent.verified ? '✓ Vérifié' : '⏳ En attente'}
                </span>
              </div>
            </div>

            <div className="admin-modal-body">
              <section>
                <h3>Email</h3>
                <p>{selectedTalent.email}</p>
              </section>

              <section>
                <h3>À propos</h3>
                <p>{selectedTalent.bio}</p>
              </section>

              {selectedTalent.skills && (
                <section>
                  <h3>Compétences ({selectedTalent.skills.length})</h3>
                  <div className="skills-full">
                    {selectedTalent.skills.map((skill, i) => (
                      <span key={i}>{skill}</span>
                    ))}
                  </div>
                </section>
              )}

              {selectedTalent.languages && (
                <section>
                  <h3>Langues</h3>
                  <div className="languages-full">
                    {selectedTalent.languages.map((lang, i) => (
                      <span key={i}>🌍 {lang}</span>
                    ))}
                  </div>
                </section>
              )}

              {selectedTalent.collaboration && (
                <section>
                  <h3>Cherche</h3>
                  <ul>
                    {selectedTalent.collaboration.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {!selectedTalent.verified && (
              <div className="admin-modal-footer">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    handleVerify(selectedTalent.id);
                    setSelectedTalent(null);
                  }}
                >
                  <Check size={18} /> Vérifier ce talent
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    handleReject(selectedTalent.id);
                    setSelectedTalent(null);
                  }}
                >
                  <X size={18} /> Rejeter
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
