import React from 'react';
import '../styles/Progress.css';

export default function Progress({ 
  value = 0, 
  max = 100,
  label,
  showPercent = true,
  color = 'primary'
}) {
  const percentage = (value / max) * 100;

  return (
    <div className="progress-container">
      {label && (
        <div className="progress-label">
          <span>{label}</span>
          {showPercent && <span className="progress-percent">{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className="progress-bar">
        <div 
          className={`progress-fill progress-${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
