import React from 'react';
import '../styles/Badge.css';

export default function Badge({ 
  label, 
  variant = 'primary', // primary, secondary, success, danger, warning
  size = 'medium', // small, medium, large
  icon,
  closable,
  onClose
}) {
  return (
    <span className={`badge badge-${variant} badge-${size}`}>
      {icon && <span className="badge-icon">{icon}</span>}
      <span className="badge-label">{label}</span>
      {closable && (
        <button 
          className="badge-close" 
          onClick={onClose}
          aria-label="Remove"
        >
          ×
        </button>
      )}
    </span>
  );
}
