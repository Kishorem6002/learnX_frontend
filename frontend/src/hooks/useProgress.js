import { useCallback, useState } from 'react';
import progressApi from '../api/progressApi';
import useAsync from './useAsync';

export function useProgress(initialTimeframe = '7d') {
  const [timeframe, setTimeframe] = useState(initialTimeframe);

  const fetchOverview = useCallback(async () => {
    const [overview, activity, skills] = await Promise.all([
      progressApi.getOverview().catch(() => null),
      progressApi.getActivityLogs(timeframe).catch(() => []),
      progressApi.getSkillProgress().catch(() => []),
    ]);

    return {
      overview: overview || {},
      activity: activity || [],
      skills: skills || [],
    };
  }, [timeframe]);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(
    fetchOverview,
    true,
    [timeframe],
    { overview: {}, activity: [], skills: [] }
  );

  const logStudySession = useCallback(async (sessionData) => {
    try {
      await progressApi.logSession(sessionData);
      refetch();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [refetch]);

  return {
    progress: data?.overview || {},
    activityLogs: data?.activity || [],
    skillProgress: data?.skills || [],
    loading,
    error,
    isEmpty,
    timeframe,
    setTimeframe,
    refetch,
    mutate,
    logStudySession,
  };
}

export default useProgress;
