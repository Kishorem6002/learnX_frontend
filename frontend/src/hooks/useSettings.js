import { useCallback } from 'react';
import settingsApi from '../api/settingsApi';
import useAsync from './useAsync';

export function useSettings() {
  const fetchSettings = useCallback(async () => {
    return settingsApi.getSettings();
  }, []);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(
    fetchSettings,
    true,
    [],
    null
  );

  const updateSettings = useCallback(async (settingsData) => {
    try {
      const updated = await settingsApi.updateSettings(settingsData);
      mutate(updated || settingsData);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const updateNotifications = useCallback(async (preferences) => {
    try {
      await settingsApi.updateNotifications(preferences);
      mutate((prev) => ({
        ...prev,
        notifications: { ...prev?.notifications, ...preferences },
      }));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  const changePassword = useCallback(async (passwords) => {
    try {
      await settingsApi.changePassword(passwords);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  return {
    settings: data,
    loading,
    error,
    isEmpty,
    refetch,
    mutate,
    updateSettings,
    updateNotifications,
    changePassword,
  };
}

export default useSettings;
