import DashboardLayout from '../../layouts/DashboardLayout';
import LevelCard from '../../components/rewards/LevelCard';
import RewardTimeline from '../../components/rewards/RewardTimeline';
import Skeleton from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import useRewards from '../../hooks/useRewards';
import { Gift } from 'lucide-react';

export default function Rewards() {
  const { rewards, currentPoints, loading, error, refetch, claimReward } = useRewards();

  const levelData = {
    currentPoints,
    rewardsRoadmap: Array.isArray(rewards) ? rewards : [],
  };

  return (
    <DashboardLayout>
      <div className="rewards-page-container animate-fade-in">
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Gift size={24} style={{ color: 'var(--color-primary)' }} />
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
              Rewards
            </h1>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Earn XP to unlock new privileges, verified credentials, and specialized learning tracks.
          </p>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Skeleton variant="card" height="240px" />
            <Skeleton variant="card" height="400px" />
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load reward catalog"
            message={error}
            onRetry={refetch}
          />
        ) : (
          <>
            {/* Level Progression Banner */}
            <LevelCard levelData={levelData} />

            {/* Rewards Progression Roadmap */}
            <RewardTimeline
              rewards={Array.isArray(rewards) ? rewards : []}
              onClaimReward={claimReward}
            />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
