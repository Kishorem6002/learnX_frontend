import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import UserRankCard from '../../components/leaderboard/UserRankCard';
import LeaderboardPodium from '../../components/leaderboard/LeaderboardPodium';
import LeaderboardTable from '../../components/leaderboard/LeaderboardTable';
import ParticleField from '../../3d/ParticleField';
import Skeleton from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import useLeaderboard from '../../hooks/useLeaderboard';
import { Award, Users } from 'lucide-react';

export default function Leaderboard() {
  const [timeframe, setTimeframe] = useState('weekly');
  const { users, currentUserRank, loading, error, refetch } = useLeaderboard(timeframe);

  const topThree = Array.isArray(users) ? users.slice(0, 3) : [];

  return (
    <DashboardLayout>
      <div className="leaderboard-page-container animate-fade-in" style={{ position: 'relative' }}>
        {/* Ambient Particles */}
        <ParticleField count={60} opacity={0.2} />

        {/* Header */}
        <div style={{ marginBottom: '1.75rem', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Award size={24} style={{ color: 'var(--color-primary)' }} />
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
              Leaderboard
            </h1>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            See how you're progressing alongside other learners in your cohort through practice, milestones, and study consistency.
          </p>
        </div>

        {/* Current User Standing Card */}
        {currentUserRank && (
          <div style={{ position: 'relative', zIndex: 2 }}>
            <UserRankCard userStats={currentUserRank} />
          </div>
        )}

        {/* Timeframe Filter Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.75rem',
            flexWrap: 'wrap',
            gap: '1rem',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className={`btn btn-sm ${timeframe === 'weekly' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTimeframe('weekly')}
            >
              This Week
            </button>

            <button
              type="button"
              className={`btn btn-sm ${timeframe === 'monthly' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTimeframe('monthly')}
            >
              This Month
            </button>

            <button
              type="button"
              className={`btn btn-sm ${timeframe === 'all-time' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTimeframe('all-time')}
            >
              All Time
            </button>
          </div>

          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Users size={14} /> Active learner cohort
          </span>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Skeleton variant="card" height="260px" />
            <Skeleton variant="card" height="320px" />
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load leaderboard rankings"
            message={error}
            onRetry={refetch}
          />
        ) : (
          <>
            {/* Top 3 Podium View */}
            {topThree.length >= 3 && (
              <div style={{ position: 'relative', zIndex: 2 }}>
                <LeaderboardPodium topThree={topThree} />
              </div>
            )}

            {/* Global Leaderboard Table */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              <LeaderboardTable learners={users} />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
