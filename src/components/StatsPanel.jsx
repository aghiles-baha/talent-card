import React, { useMemo } from 'react';
import useTalentStore from '../store/talentStore';
import { Users, CheckCircle, Zap, Globe } from 'lucide-react';
import '../styles/StatsPanel.css';

export default function StatsPanel() {
  const stats = useMemo(() => useTalentStore.getState().getStats(), []);

  return (
    <div className="stats-panel">
      <div className="stat-card">
        <div className="stat-icon" style={{ background: 'var(--primary-light)' }}>
          <Users size={24} color="var(--primary)" />
        </div>
        <div className="stat-content">
          <h3>{stats.totalTalents}</h3>
          <p>Talents Total</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon" style={{ background: 'rgba(76, 175, 80, 0.1)' }}>
          <CheckCircle size={24} color="var(--success)" />
        </div>
        <div className="stat-content">
          <h3>{stats.verifiedTalents}</h3>
          <p>Talents Vérifiés</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon" style={{ background: 'rgba(255, 152, 0, 0.1)' }}>
          <Zap size={24} color="var(--secondary)" />
        </div>
        <div className="stat-content">
          <h3>{stats.skills?.length || 0}</h3>
          <p>Compétences Uniques</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon" style={{ background: 'rgba(33, 150, 243, 0.1)' }}>
          <Globe size={24} color="var(--primary)" />
        </div>
        <div className="stat-content">
          <h3>{stats.languages?.length || 0}</h3>
          <p>Langues Parlées</p>
        </div>
      </div>
    </div>
  );
}
