import React, { useState, useEffect } from 'react';
import useTalentStore from '../store/talentStore';
import { Plus, Trash2, Edit2, Save, X, CheckCircle, AlertCircle } from 'lucide-react';
import TalentCard from '../components/TalentCard';
import '../styles/ProfilePage.css';

export default function ProfilePage() {
  const addTalent = useTalentStore((state) => state.addTalent);
  const currentUser = useTalentStore((state) => state.currentUser);
  const talents = useTalentStore((state) => state.talents);
  
  // Profile démo
  const demoProfile = {
    name: 'Sophie Martin',
    email: 'sophie@example.com',
    title: 'Développeuse Full Stack',
    bio: 'Passionnée par React et Node.js avec 5 ans d\'expérience. Spécialisée dans les applications web modernes.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie',
    skills: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker'],
    languages: ['Français', 'Anglais', 'Espagnol'],
    projects: [
      { title: 'AppBudget', description: 'Application de gestion budgétaire', link: '#' },
      { title: 'CollabHub', description: 'Plateforme collaborative', link: '#' },
    ],
    collaboration: ['Mentoring', 'Partenariats', 'Co-création'],
    passions: 'Tech, Entrepreneuriat, Développement personnel',
    verified: true,
  };

  const [isEditMode, setIsEditMode] = useState(false);
  const [showDemo, setShowDemo] = useState(true);
  const [savedProfile, setSavedProfile] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    title: '',
    bio: '',
    avatar: currentUser?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
    skills: [],
    languages: [],
    projects: [],
    collaboration: [],
    passions: '',
  });

  const [newSkill, setNewSkill] = useState('');
  const [newLanguage, setNewLanguage] = useState('');
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    link: '',
  });

  const collaborationOptions = [
    'Aide sur des projets',
    'Mentoring',
    'Partenariats',
    'Freelance',
    'Stage',
    'Co-création',
  ];

  // Récupérer le profil sauvegardé de l'utilisateur
  useEffect(() => {
    if (currentUser?.email) {
      const userProfile = talents.find(t => t.email === currentUser.email);
      if (userProfile) {
        setSavedProfile(userProfile);
        setFormData(userProfile);
      }
    }
  }, [talents, currentUser]);

  // Afficher message de succès temporaire
  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (index) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  const handleAddLanguage = () => {
    if (newLanguage.trim()) {
      setFormData({
        ...formData,
        languages: [...formData.languages, newLanguage.trim()],
      });
      setNewLanguage('');
    }
  };

  const handleRemoveLanguage = (index) => {
    setFormData({
      ...formData,
      languages: formData.languages.filter((_, i) => i !== index),
    });
  };

  const handleAddProject = () => {
    if (newProject.title.trim()) {
      setFormData({
        ...formData,
        projects: [...formData.projects, newProject],
      });
      setNewProject({ title: '', description: '', link: '' });
    }
  };

  const handleRemoveProject = (index) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((_, i) => i !== index),
    });
  };

  const handleToggleCollaboration = (type) => {
    setFormData({
      ...formData,
      collaboration: formData.collaboration.includes(type)
        ? formData.collaboration.filter(c => c !== type)
        : [...formData.collaboration, type],
    });
  };

  const handleSaveProfile = () => {
    if (!formData.name || !formData.email || !formData.title || !formData.bio) {
      alert('Veuillez remplir les champs obligatoires (*, Nom, Email, Titre, Bio)');
      return;
    }

    const profileToSave = {
      ...formData,
      verified: false,
      email: formData.email,
    };

    addTalent(profileToSave);
    setSavedProfile(profileToSave);
    setIsEditMode(false);
    showSuccess('✓ Profil sauvegardé avec succès!');
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>Mon Profil de Talent</h1>
        <p>Présentez vos compétences et trouvez des collaborateurs</p>
      </div>

      {/* Message de succès */}
      {successMessage && (
        <div className="success-message">
          <CheckCircle size={20} /> {successMessage}
        </div>
      )}

      {/* Onglets */}
      <div className="profile-tabs">
        <button
          className={`tab ${!showDemo ? 'active' : ''}`}
          onClick={() => setShowDemo(false)}
        >
          Mon Profil
        </button>
        <button
          className={`tab ${showDemo ? 'active' : ''}`}
          onClick={() => setShowDemo(true)}
        >
          📋 Voir un Exemple
        </button>
      </div>

      {/* Section DÉMO */}
      {showDemo && (
        <div className="profile-demo-section">
          <div className="demo-header">
            <h2>📚 Profil Exemple - Sophie Martin</h2>
            <p>Voici comment apparaîtra ton profil aux autres talents</p>
          </div>
          <div className="demo-preview">
            <TalentCard talent={demoProfile} />
          </div>
          <div className="demo-info">
            <AlertCircle size={18} />
            <p>Remplis le formulaire ci-dessous pour créer ton propre profil basé sur ce modèle</p>
          </div>
        </div>
      )}

      {/* Section MON PROFIL */}
      {!showDemo && (
        <div className="profile-container">
          {/* Stats du profil */}
          {savedProfile && (
            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-label">Compétences</span>
                <span className="stat-value">{savedProfile.skills?.length || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Langues</span>
                <span className="stat-value">{savedProfile.languages?.length || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Projets</span>
                <span className="stat-value">{savedProfile.projects?.length || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Status</span>
                <span className="stat-value">
                  {savedProfile.verified ? '✓ Vérifié' : '⏳ En attente'}
                </span>
              </div>
            </div>
          )}

          {/* Section Infos Personnelles */}
          <section className="profile-section">
            <div className="section-header">
              <h2>👤 Informations Personnelles</h2>
              {!isEditMode && (
                <button className="btn-edit" onClick={() => setIsEditMode(true)}>
                  <Edit2 size={18} /> Éditer
                </button>
              )}
            </div>

            {isEditMode ? (
              <div className="form-group">
                <div className="form-row">
                  <div className="form-field">
                    <label>Nom *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div className="form-field">
                    <label>Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label>Titre Professionnel *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Ex: Développeur Full Stack"
                    />
                  </div>
                  <div className="form-field">
                    <label>Avatar URL</label>
                    <input
                      type="url"
                      value={formData.avatar}
                      onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                      placeholder="https://api.dicebear.com/7.x/avataaars/svg?seed=YourName"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>À propos de vous *</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Décrivez votre expérience, expertise et ce qui vous rend unique"
                    rows="4"
                  />
                </div>

                <div className="form-field">
                  <label>Vos Passions & Intérêts</label>
                  <textarea
                    value={formData.passions}
                    onChange={(e) => setFormData({ ...formData, passions: e.target.value })}
                    placeholder="Tech, Innovation, Entrepreneuriat, etc."
                    rows="2"
                  />
                </div>
              </div>
            ) : (
              <div className="profile-info">
                <img src={formData.avatar} alt={formData.name} className="profile-avatar" />
                <div className="profile-details">
                  <h3>{formData.name || 'Profil vide'}</h3>
                  <p className="title">{formData.title || 'Pas de titre'}</p>
                  <p className="email">📧 {formData.email}</p>
                  {savedProfile?.verified && (
                    <span className="verified-badge-large">✓ Talent Vérifié</span>
                  )}
                  <p className="bio">{formData.bio}</p>
                  {formData.passions && (
                    <p className="passions">
                      <strong>🎯 Passions:</strong> {formData.passions}
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Section Compétences */}
          <section className="profile-section">
            <h2>💡 Compétences Techniques</h2>
            <div className="skills-manager">
              {isEditMode && (
                <div className="input-group">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Ex: React, Node.js, Python..."
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                  />
                  <button onClick={handleAddSkill} className="btn-add" title="Ajouter une compétence">
                    <Plus size={18} />
                  </button>
                </div>
              )}

              <div className="tags-container">
                {formData.skills.length > 0 ? (
                  formData.skills.map((skill, index) => (
                    <div key={index} className="tag tag-skill">
                      <span>{skill}</span>
                      {isEditMode && (
                        <button
                          onClick={() => handleRemoveSkill(index)}
                          className="tag-remove"
                          title="Supprimer"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="empty-message">Aucune compétence ajoutée</p>
                )}
              </div>
            </div>
          </section>

          {/* Section Langues */}
          <section className="profile-section">
            <h2>🌍 Langues Parlées</h2>
            <div className="languages-manager">
              {isEditMode && (
                <div className="input-group">
                  <input
                    type="text"
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    placeholder="Ex: Français, Anglais, Espagnol..."
                    onKeyPress={(e) => e.key === 'Enter' && handleAddLanguage()}
                  />
                  <button onClick={handleAddLanguage} className="btn-add" title="Ajouter une langue">
                    <Plus size={18} />
                  </button>
                </div>
              )}

              <div className="tags-container">
                {formData.languages.length > 0 ? (
                  formData.languages.map((lang, index) => (
                    <div key={index} className="tag tag-language">
                      <span>🗣️ {lang}</span>
                      {isEditMode && (
                        <button
                          onClick={() => handleRemoveLanguage(index)}
                          className="tag-remove"
                          title="Supprimer"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="empty-message">Aucune langue ajoutée</p>
                )}
              </div>
            </div>
          </section>

          {/* Section Projets */}
          <section className="profile-section">
            <h2>🎯 Projets Personnels</h2>
            {isEditMode && (
              <div className="project-input">
                <div className="form-row">
                  <div className="form-field">
                    <label>Titre du projet</label>
                    <input
                      type="text"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      placeholder="Titre du projet"
                    />
                  </div>
                  <div className="form-field">
                    <label>Lien (optionnel)</label>
                    <input
                      type="url"
                      value={newProject.link}
                      onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Description</label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    placeholder="Décrivez votre projet"
                    rows="2"
                  />
                </div>

                <button onClick={handleAddProject} className="btn btn-secondary">
                  <Plus size={18} /> Ajouter le projet
                </button>
              </div>
            )}

            <div className="projects-list">
              {formData.projects.length > 0 ? (
                formData.projects.map((project, index) => (
                  <div key={index} className="project-card">
                    <div className="project-header">
                      <h4>{project.title}</h4>
                      {isEditMode && (
                        <button
                          onClick={() => handleRemoveProject(index)}
                          className="btn-remove"
                          title="Supprimer"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                    <p>{project.description}</p>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                        Voir le projet →
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <p className="empty-message">Aucun projet ajouté</p>
              )}
            </div>
          </section>

          {/* Section Collaboration */}
          <section className="profile-section">
            <h2>🤝 Ce que je cherche</h2>
            <div className="collaboration-options">
              {collaborationOptions.map((option) => (
                <label key={option} className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={formData.collaboration.includes(option)}
                    onChange={() => handleToggleCollaboration(option)}
                    disabled={!isEditMode}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Boutons d'action */}
          {isEditMode && (
            <div className="profile-actions">
              <button className="btn btn-primary" onClick={handleSaveProfile}>
                <Save size={18} /> Sauvegarder le profil
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setIsEditMode(false)}
              >
                <X size={18} /> Annuler
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
