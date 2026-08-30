import { useCallback, useState } from 'react';
import practiceApi from '../api/practiceApi';
import useAsync from './useAsync';

export function usePractice(initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);

  const fetchPracticeData = useCallback(async () => {
    const [problemsRes, challengeRes, statsRes] = await Promise.all([
      practiceApi.getProblems(filters).catch(() => []),
      practiceApi.getDailyChallenge().catch(() => null),
      practiceApi.getPracticeStats().catch(() => null),
    ]);

    return {
      problems: problemsRes || [],
      dailyChallenge: challengeRes || null,
      stats: statsRes || {},
    };
  }, [filters]);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(
    fetchPracticeData,
    true,
    [filters],
    { problems: [], dailyChallenge: null, stats: {} }
  );

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const submitSolution = useCallback(async (problemId, code, language = 'javascript') => {
    try {
      const result = await practiceApi.submitSolution(problemId, { code, language });
      refetch();
      return { success: true, result };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [refetch]);

  return {
    problems: data?.problems || [],
    dailyChallenge: data?.dailyChallenge || null,
    stats: data?.stats || {},
    loading,
    error,
    isEmpty,
    filters,
    updateFilters,
    refetch,
    mutate,
    submitSolution,
  };
}

export default usePractice;
