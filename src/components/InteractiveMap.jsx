import React, { useMemo } from 'react';
import '../styles/InteractiveMap.css';

export default function InteractiveMap({ talents }) {
  const mapData = useMemo(() => {
    const skills = {};
    const languages = {};

    talents.forEach((talent) => {
      (talent.skills || []).forEach((skill) => {
        if (!skills[skill]) {
          skills[skill] = { name: skill, count: 0, talents: [] };
        }
        skills[skill].count += 1;
        skills[skill].talents.push(talent.name);
      });

      (talent.languages || []).forEach((lang) => {
        if (!languages[lang]) {
          languages[lang] = { name: lang, count: 0, talents: [] };
        }
        languages[lang].count += 1;
        languages[lang].talents.push(talent.name);
      });
    });

    return { skills: Object.values(skills), languages: Object.values(languages) };
  }, [talents]);

  const skillClusters = useMemo(() => {
    return mapData.skills
      .sort((a, b) => b.count - a.count)
      .slice(0, 12)
      .map((skill, idx) => {
        const angle = (idx / 12) * 2 * Math.PI;
        const radius = 150;
        const x = 250 + radius * Math.cos(angle);
        const y = 250 + radius * Math.sin(angle);
        const size = 20 + skill.count * 5;

        return { ...skill, x, y, size };
      });
  }, [mapData]);

  return (
    <div className="interactive-map">
      <h2>Carte Interactive des Talents</h2>
      <svg width="500" height="500" className="map-svg">
        {/* Grille de fond */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="500" height="500" fill="url(#grid)" />

        {/* Centre */}
        <circle cx="250" cy="250" r="5" fill="#2196F3" />

        {/* Clusters de compétences */}
        {skillClusters.map((skill, idx) => (
          <g key={`skill-${idx}`}>
            <circle
              cx={skill.x}
              cy={skill.y}
              r={skill.size}
              fill={`hsl(${(idx / 12) * 360}, 70%, 60%)`}
              opacity="0.7"
              className="cluster-node"
            />
            <text
              x={skill.x}
              y={skill.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="cluster-label"
            >
              {skill.name.slice(0, 8)}
            </text>
            <title>{`${skill.name}\n${skill.count} talents`}</title>
          </g>
        ))}
      </svg>

      <div className="map-legend">
        <h3>Légende</h3>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#2196F3' }}></div>
            <span>Centre (Cœur des talents)</span>
          </div>
          <p className="legend-note">
            Plus la bulle est grande, plus il y a de talents avec cette compétence
          </p>
        </div>
      </div>
    </div>
  );
}
