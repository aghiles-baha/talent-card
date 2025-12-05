import React from 'react';
import { User } from 'lucide-react';
import '../styles/Avatar.css';

export default function Avatar({ src, alt, size = 'medium', onClick }) {
  const sizeClass = `avatar-${size}`;
  
  return (
    <div 
      className={`avatar ${sizeClass}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {src ? (
        <img src={src} alt={alt || 'Avatar'} />
      ) : (
        <div className="avatar-placeholder">
          <User size={size === 'small' ? 16 : size === 'large' ? 32 : 24} />
        </div>
      )}
    </div>
  );
}
