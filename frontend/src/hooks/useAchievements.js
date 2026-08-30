import { useCallback, useState } from 'react';
import gamificationApi from '../api/gamificationApi';
import useAsync from './useAsync';

export function useAchievements(initialCategory = 'all') {
  const [category, setCategory] = useState(initialCategory);

  const fetchAchievements = useCallback(async () => {
    return gamificationApi.getAchievements(category === 'all' ? undefined : category);
  }, [category]);

  const { data, loading, error, isEmpty, refetch } = useAsync(
    fetchAchievements,
    true,
    [category],
    []
  );

  return {
    achievements: Array.isArray(data) ? data : (data?.achievements || []),
    categories: data?.categories || ['all', 'learning', 'streaks', 'mastery', 'community'],
    loading,
    error,
    isEmpty,
    category,
    setCategory,
    refetch,
  };
}

export default useAchievements;
