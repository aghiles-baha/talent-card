import React from 'react';
import { Check } from 'lucide-react';
import '../styles/TalentCard.css';

export default function TalentCard({ talent, onClick }) {
  return (
    <div className="talent-card" onClick={onClick}>
      <div className="talent-header">
        <img src={talent.avatar} alt={talent.name} className="talent-avatar" />
        <div className="talent-info-header">
          <div className="talent-name-verified">
            <h3>{talent.name}</h3>
            {talent.verified && (
              <span className="badge-verified" title="Talent vérifiés">
                <Check size={14} />
              </span>
            )}
          </div>
          <p className="talent-title">{talent.title}</p>
        </div>
      </div>

      <p className="talent-bio">{talent.bio}</p>

      {talent.skills && talent.skills.length > 0 && (
        <div className="talent-section">
          <h4>Compétences</h4>
          <div className="skills-list">
            {talent.skills.slice(0, 5).map((skill, i) => (
              <span key={i} className="skill-tag">
                {skill}
              </span>
            ))}
            {talent.skills.length > 5 && (
              <span className="skill-tag more">+{talent.skills.length - 5}</span>
            )}
          </div>
        </div>
      )}

      {talent.languages && talent.languages.length > 0 && (
        <div className="talent-section">
          <h4>Langues</h4>
          <div className="languages-list">
            {talent.languages.map((lang, i) => (
              <span key={i} className="language-tag">
                {lang}
              </span>
            ))}
          </div>
        </div>
      )}

      {talent.collaboration && talent.collaboration.length > 0 && (
        <div className="talent-section">
          <h4>À la recherche de</h4>
          <p className="collaboration-text">
            {talent.collaboration.join(', ')}
          </p>
        </div>
      )}

      <div className="talent-footer">
        <span className="view-profile-link">Voir le profil →</span>
      </div>
    </div>
  );
}
