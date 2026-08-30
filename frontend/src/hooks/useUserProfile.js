import { useCallback } from 'react';
import userApi from '../api/userApi';
import useAsync from './useAsync';

export function useUserProfile() {
  const fetchFullProfile = useCallback(async () => {
    const [profile, stats, skills, certifications] = await Promise.all([
      userApi.getProfile().catch(() => ({})),
      userApi.getStats().catch(() => ({})),
      userApi.getSkills().catch(() => []),
      userApi.getCertifications().catch(() => []),
    ]);

    return {
      profile: profile || {},
      stats: stats || {},
      skills: skills || [],
      certifications: certifications || [],
    };
  }, []);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(
    fetchFullProfile,
    true,
    [],
    { profile: {}, stats: {}, skills: [], certifications: [] }
  );

  const updateProfile = useCallback(async (updatedData) => {
    try {
      const result = await userApi.updateProfile(updatedData);
      mutate((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...result },
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const addSkill = useCallback(async (skill) => {
    try {
      const newSkill = await userApi.addSkill(skill);
      mutate((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill || skill],
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const deleteSkill = useCallback(async (skillId) => {
    try {
      await userApi.deleteSkill(skillId);
      mutate((prev) => ({
        ...prev,
        skills: prev.skills.filter((s) => s.id !== skillId && s.name !== skillId),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const addCertification = useCallback(async (cert) => {
    try {
      const newCert = await userApi.addCertification(cert);
      mutate((prev) => ({
        ...prev,
        certifications: [...prev.certifications, newCert || cert],
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const deleteCertification = useCallback(async (certId) => {
    try {
      await userApi.deleteCertification(certId);
      mutate((prev) => ({
        ...prev,
        certifications: prev.certifications.filter((c) => c.id !== certId),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  return {
    profile: data?.profile || {},
    stats: data?.stats || {},
    skills: data?.skills || [],
    certifications: data?.certifications || [],
    loading,
    error,
    isEmpty,
    refetch,
    mutate,
    updateProfile,
    addSkill,
    deleteSkill,
    addCertification,
    deleteCertification,
  };
}

export default useUserProfile;
