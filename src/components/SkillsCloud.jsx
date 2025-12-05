import React, { useMemo } from 'react';
import '../styles/SkillsCloud.css';

export default function SkillsCloud({ talents }) {
  const skillsData = useMemo(() => {
    const skills = {};
    talents.forEach((talent) => {
      (talent.skills || []).forEach((skill) => {
        skills[skill] = (skills[skill] || 0) + 1;
      });
    });

    const sortedSkills = Object.entries(skills)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 50);

    const maxCount = Math.max(...sortedSkills.map(s => s.count), 1);
    const minCount = Math.min(...sortedSkills.map(s => s.count), 1);

    return sortedSkills.map((skill) => {
      const normalized = (skill.count - minCount) / (maxCount - minCount || 1);
      const size = 12 + normalized * 32; // Entre 12px et 44px
      const opacity = 0.6 + normalized * 0.4; // Entre 0.6 et 1

      return { ...skill, size, opacity };
    });
  }, [talents]);

  return (
    <div className="skills-cloud">
      <h2>Nuage de Compétences</h2>
      <div className="cloud-container">
        {skillsData.map((skill) => (
          <div
            key={skill.name}
            className="cloud-word"
            style={{
              fontSize: `${skill.size}px`,
              opacity: skill.opacity,
              color: `hsl(${Math.random() * 360}, 70%, 50%)`,
            }}
            title={`${skill.name} (${skill.count} talents)`}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </div>
  );
}
