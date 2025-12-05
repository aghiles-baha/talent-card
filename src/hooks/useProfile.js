import { useState, useCallback } from 'react';
import useTalentStore from '../store/talentStore';

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const currentUser = useTalentStore((state) => state.currentUser);

  const createProfile = useCallback(async (profileData) => {
    setIsSaving(true);
    try {
      const newProfile = {
        ...profileData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        verified: false,
      };
      useTalentStore.getState().addTalent(newProfile);
      setProfile(newProfile);
      return newProfile;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateProfile = useCallback(async (profileId, profileData) => {
    setIsSaving(true);
    try {
      const updatedProfile = {
        ...profile,
        ...profileData,
        updatedAt: new Date().toISOString(),
      };
      useTalentStore.getState().addTalent(updatedProfile);
      setProfile(updatedProfile);
      return updatedProfile;
    } finally {
      setIsSaving(false);
    }
  }, [profile]);

  const deleteProfile = useCallback(async (profileId) => {
    setIsSaving(true);
    try {
      useTalentStore.getState().deleteTalent(profileId);
      setProfile(null);
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    profile,
    isEditing,
    isSaving,
    currentUser,
    createProfile,
    updateProfile,
    deleteProfile,
    setIsEditing,
    setProfile,
  };
}
