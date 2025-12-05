import React from 'react';
import { Search, Inbox } from 'lucide-react';
import '../styles/EmptyState.css';

export default function EmptyState({ 
  title = 'Aucun résultat',
  description = 'Essayez d\'ajuster vos filtres ou votre recherche',
  icon = Search,
  action,
  actionLabel
}) {
  const Icon = icon;

  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={48} />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {action && (
        <button className="btn btn-primary" onClick={action}>
          {actionLabel || 'Retour'}
        </button>
      )}
    </div>
  );
}
