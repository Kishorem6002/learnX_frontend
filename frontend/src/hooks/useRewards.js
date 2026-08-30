import { useCallback } from 'react';
import gamificationApi from '../api/gamificationApi';
import useAsync from './useAsync';

export function useRewards() {
  const fetchRewards = useCallback(async () => {
    return gamificationApi.getRewards();
  }, []);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(
    fetchRewards,
    true,
    [],
    { tiers: [], claimedRewards: [] }
  );

  const claimReward = useCallback(async (rewardId) => {
    try {
      await gamificationApi.claimReward(rewardId);
      mutate((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          tiers: prev.tiers?.map((tier) =>
            tier.id === rewardId ? { ...tier, claimed: true } : tier
          ),
        };
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  return {
    rewards: data?.tiers || (Array.isArray(data) ? data : []),
    currentPoints: data?.currentPoints || 0,
    loading,
    error,
    isEmpty,
    refetch,
    claimReward,
  };
}

export default useRewards;
