import { useState, useCallback } from 'react';
import useTalentStore from '../store/talentStore';

export function useAdmin() {
  const [selectedTalent, setSelectedTalent] = useState(null);
  const [filterType, setFilterType] = useState('all'); // all, pending, verified
  const admins = useTalentStore((state) => state.admins);
  const currentUser = useTalentStore((state) => state.currentUser);

  const isAdmin = useCallback(() => {
    return currentUser?.isAdmin || admins.includes(currentUser?.email);
  }, [currentUser, admins]);

  const approveTalent = useCallback((talentId) => {
    useTalentStore.getState().verifyTalent(talentId, true);
  }, []);

  const rejectTalent = useCallback((talentId) => {
    useTalentStore.getState().verifyTalent(talentId, false);
  }, []);

  const getFilteredTalents = useCallback(() => {
    const allTalents = useTalentStore.getState().getAllTalents();
    
    if (filterType === 'pending') {
      return allTalents.filter(t => !t.verified);
    }
    if (filterType === 'verified') {
      return allTalents.filter(t => t.verified);
    }
    return allTalents;
  }, [filterType]);

  return {
    selectedTalent,
    filterType,
    isAdmin: isAdmin(),
    admins,
    approveTalent,
    rejectTalent,
    getFilteredTalents,
    setSelectedTalent,
    setFilterType,
  };
}
