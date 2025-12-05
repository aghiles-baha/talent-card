import React, { useState } from 'react';
import useTalentStore from '../store/talentStore';
import { Search, Filter, X } from 'lucide-react';
import '../styles/SearchBar.css';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    skills: [],
    languages: [],
    verifiedOnly: false,
    collaborationType: '',
  });

  const talents = useTalentStore((state) => state.talents);
  
  // Compute stats from talents
  const stats = React.useMemo(() => {
    const allSkills = {};
    const allLanguages = {};

    talents.forEach((talent) => {
      (talent.skills || []).forEach((skill) => {
        allSkills[skill] = (allSkills[skill] || 0) + 1;
      });
      (talent.languages || []).forEach((lang) => {
        allLanguages[lang] = (allLanguages[lang] || 0) + 1;
      });
    });

    return {
      totalTalents: talents.length,
      verifiedTalents: talents.filter(t => t.verified).length,
      skills: Object.entries(allSkills).map(([name, count]) => ({ name, count })),
      languages: Object.entries(allLanguages).map(([name, count]) => ({ name, count })),
    };
  }, [talents]);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value, filters);
  };

  const handleFilterChange = (type, value) => {
    const updated = { ...filters };
    if (type === 'verifiedOnly') {
      updated[type] = !updated[type];
    } else if (Array.isArray(updated[type])) {
      if (updated[type].includes(value)) {
        updated[type] = updated[type].filter(v => v !== value);
      } else {
        updated[type] = [...updated[type], value];
      }
    } else {
      updated[type] = updated[type] === value ? '' : value;
    }
    setFilters(updated);
    onSearch(query, updated);
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Rechercher des talents, compétences, langues..."
          value={query}
          onChange={handleSearch}
          className="search-input"
        />
        <button
          className="filter-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filtres
        </button>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-section">
            <h4>Compétences</h4>
            <div className="filter-options">
              {stats.skills.slice(0, 8).map((skill) => (
                <label key={skill.name} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters.skills.includes(skill.name)}
                    onChange={() => handleFilterChange('skills', skill.name)}
                  />
                  <span>{skill.name} ({skill.count})</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4>Langues</h4>
            <div className="filter-options">
              {stats.languages.slice(0, 8).map((lang) => (
                <label key={lang.name} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters.languages.includes(lang.name)}
                    onChange={() => handleFilterChange('languages', lang.name)}
                  />
                  <span>{lang.name} ({lang.count})</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4>Autres filtres</h4>
            <label className="filter-option">
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={() => handleFilterChange('verifiedOnly', true)}
              />
              <span>✓ Talents vérifiés uniquement</span>
            </label>
          </div>

          <button
            className="clear-filters-btn"
            onClick={() => {
              setFilters({
                skills: [],
                languages: [],
                verifiedOnly: false,
                collaborationType: '',
              });
              setQuery('');
              onSearch('', {});
            }}
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
