import React from 'react';
import { Filter, X } from 'lucide-react';
import '../styles/FilterPanel.css';

export default function FilterPanel({ 
  filters, 
  onFilterChange, 
  skills = [], 
  languages = [],
  collaborationTypes = ['Mentoring', 'Freelance', 'Partenariats', 'Co-création']
}) {
  const handleSkillToggle = (skill) => {
    const newSkills = filters.skills?.includes(skill)
      ? filters.skills.filter(s => s !== skill)
      : [...(filters.skills || []), skill];
    onFilterChange({ ...filters, skills: newSkills });
  };

  const handleLanguageToggle = (language) => {
    const newLanguages = filters.languages?.includes(language)
      ? filters.languages.filter(l => l !== language)
      : [...(filters.languages || []), language];
    onFilterChange({ ...filters, languages: newLanguages });
  };

  const handleCollaborationToggle = (type) => {
    const newTypes = filters.collaborationType?.includes(type)
      ? filters.collaborationType.filter(t => t !== type)
      : [...(filters.collaborationType || []), type];
    onFilterChange({ ...filters, collaborationType: newTypes });
  };

  const handleVerifiedToggle = () => {
    onFilterChange({ ...filters, verifiedOnly: !filters.verifiedOnly });
  };

  const handleReset = () => {
    onFilterChange({
      skills: [],
      languages: [],
      collaborationType: [],
      verifiedOnly: false,
    });
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <Filter size={18} />
        <h3>Filtres</h3>
        <button onClick={handleReset} className="filter-reset">
          <X size={16} /> Réinitialiser
        </button>
      </div>

      {/* Compétences */}
      {skills.length > 0 && (
        <div className="filter-section">
          <h4>Compétences</h4>
          <div className="filter-options">
            {skills.map((skill) => (
              <label key={skill} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.skills?.includes(skill)}
                  onChange={() => handleSkillToggle(skill)}
                />
                <span>{skill}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Langues */}
      {languages.length > 0 && (
        <div className="filter-section">
          <h4>Langues</h4>
          <div className="filter-options">
            {languages.map((language) => (
              <label key={language} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.languages?.includes(language)}
                  onChange={() => handleLanguageToggle(language)}
                />
                <span>{language}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Types de collaboration */}
      <div className="filter-section">
        <h4>Type de collaboration</h4>
        <div className="filter-options">
          {collaborationTypes.map((type) => (
            <label key={type} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.collaborationType?.includes(type)}
                onChange={() => handleCollaborationToggle(type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Seulement vérifiés */}
      <div className="filter-section">
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={handleVerifiedToggle}
          />
          <span>Seulement les talents vérifiés</span>
        </label>
      </div>
    </div>
  );
}
