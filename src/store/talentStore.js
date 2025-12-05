import { create } from 'zustand';

const useTalentStore = create((set, get) => ({
  talents: [],
  currentUser: null,
  admins: ['admin@definal.com'],

  // Ajouter ou mettre à jour un talent
  addTalent: (talent) =>
    set((state) => {
      const existing = state.talents.findIndex(t => t.id === talent.id);
      if (existing >= 0) {
        const updated = [...state.talents];
        updated[existing] = { ...updated[existing], ...talent };
        return { talents: updated };
      }
      const newId = `${talent.email}-${Date.now()}-${Math.random()}`;
      return { talents: [...state.talents, { ...talent, id: newId }] };
    }),

  // Supprimer un talent
  deleteTalent: (id) =>
    set((state) => ({
      talents: state.talents.filter(t => t.id !== id),
    })),

  // Définir l'utilisateur actuel
  setCurrentUser: (user) => set({ currentUser: user }),

  // Valider un talent (admin)
  verifyTalent: (id, verified) =>
    set((state) => ({
      talents: state.talents.map((t) =>
        t.id === id ? { ...t, verified, verifiedDate: new Date().toISOString() } : t
      ),
    })),

  // Rechercher les talents
  searchTalents: (query, filters = {}) => {
    const state = get();
    const query_lower = query.toLowerCase();

    return state.talents.filter((talent) => {
      // Filtre par texte
      const matchQuery =
        !query ||
        talent.name.toLowerCase().includes(query_lower) ||
        talent.bio.toLowerCase().includes(query_lower) ||
        (talent.skills || []).some(s => s.toLowerCase().includes(query_lower)) ||
        (talent.languages || []).some(l => l.toLowerCase().includes(query_lower)) ||
        (talent.projects || []).some(p => p.title.toLowerCase().includes(query_lower));

      // Filtre par compétences
      const matchSkills =
        !filters.skills ||
        filters.skills.length === 0 ||
        filters.skills.some(skill => (talent.skills || []).includes(skill));

      // Filtre par langues
      const matchLanguages =
        !filters.languages ||
        filters.languages.length === 0 ||
        filters.languages.some(lang => (talent.languages || []).includes(lang));

      // Filtre par vérification
      const matchVerified =
        !filters.verifiedOnly || talent.verified;

      // Filtre par type de collaboration
      const matchCollaboration =
        !filters.collaborationType ||
        (talent.collaboration || []).includes(filters.collaborationType);

      return matchQuery && matchSkills && matchLanguages && matchVerified && matchCollaboration;
    });
  },

  // Obtenir tous les talents uniques
  getAllTalents: () => get().talents,

  // Statistiques
  getStats: () => {
    const state = get();
    const talents = state.talents;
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
  },
}));

export { useTalentStore };
export default useTalentStore;
