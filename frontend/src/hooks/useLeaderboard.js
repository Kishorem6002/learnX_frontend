import { useCallback, useState } from 'react';
import gamificationApi from '../api/gamificationApi';
import useAsync from './useAsync';

export function useLeaderboard(initialTimeframe = 'weekly') {
  const [timeframe, setTimeframe] = useState(initialTimeframe);

  const fetchLeaderboard = useCallback(async () => {
    return gamificationApi.getLeaderboard(timeframe);
  }, [timeframe]);

  const { data, loading, error, isEmpty, refetch } = useAsync(
    fetchLeaderboard,
    true,
    [timeframe],
    { users: [], currentUserRank: null }
  );

  return {
    users: data?.users || (Array.isArray(data) ? data : []),
    currentUserRank: data?.currentUserRank || null,
    loading,
    error,
    isEmpty,
    timeframe,
    setTimeframe,
    refetch,
  };
}

export default useLeaderboard;
