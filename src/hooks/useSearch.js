import { useState, useCallback } from 'react';
import useTalentStore from '../store/talentStore';

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    skills: [],
    languages: [],
    verifiedOnly: false,
    collaborationType: '',
  });

  const searchTalents = useCallback((query, filterOptions) => {
    setSearchQuery(query);
    if (filterOptions) {
      setFilters(filterOptions);
    }
    return useTalentStore.getState().searchTalents(query, filterOptions);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setFilters({
      skills: [],
      languages: [],
      verifiedOnly: false,
      collaborationType: '',
    });
  }, []);

  return {
    searchQuery,
    filters,
    searchTalents,
    clearFilters,
    setSearchQuery,
    setFilters,
  };
}
