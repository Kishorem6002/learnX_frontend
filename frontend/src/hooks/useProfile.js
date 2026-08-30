import { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../services/profileService';

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then((data) => setProfile(data))
      .finally(() => setLoading(false));
  }, []);

  const saveProfile = async (updatedData) => {
    setLoading(true);
    try {
      const res = await updateProfile(updatedData);
      setProfile(res);
      return res;
    } finally {
      setLoading(false);
    }
  };

  return { profile, loading, saveProfile };
}
