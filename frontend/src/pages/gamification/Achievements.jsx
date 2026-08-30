import { useState, useMemo } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import AchievementTabs from '../../components/achievements/AchievementTabs';
import AchievementCard from '../../components/achievements/AchievementCard';
import Skeleton from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import useAchievements from '../../hooks/useAchievements';
import { Trophy, Award, Zap } from 'lucide-react';

export default function Achievements() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { achievements, categories, loading, error, refetch } = useAchievements();

  const filteredAchievements = useMemo(() => {
    if (!Array.isArray(achievements)) return [];
    if (activeCategory === 'All') return achievements;
    return achievements.filter((a) => a.category === activeCategory);
  }, [achievements, activeCategory]);

  const completedCount = useMemo(() => {
    if (!Array.isArray(achievements)) return 0;
    return achievements.filter((a) => a.status === 'completed' || a.unlocked).length;
  }, [achievements]);

  const totalXP = useMemo(() => {
    if (!Array.isArray(achievements)) return 0;
    return achievements
      .filter((a) => a.status === 'completed' || a.unlocked)
      .reduce((acc, a) => acc + (a.xpReward || a.xp || 0), 0);
  }, [achievements]);

  return (
    <DashboardLayout>
      <div className="achievements-page-container animate-fade-in">
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Trophy size={24} style={{ color: 'var(--xp-gold)' }} />
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
              Achievements
            </h1>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Unlock badges as you complete courses, solve challenges, and maintain consistency.
          </p>
        </div>

        {/* Milestone Summary Header Banner */}
        <div
          className="dashboard-card"
          style={{
            background: 'linear-gradient(135deg, var(--primary-50) 0%, #ede9fe 100%)',
            border: '1.5px solid var(--primary-200)',
            padding: '1.5rem 2rem',
            marginBottom: '2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-xl)',
                  background: 'var(--color-primary)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)',
                }}
              >
                <Award size={26} />
              </div>
              <div>
                <h3 style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>
                  {completedCount} of {achievements?.length || 0} Badges Unlocked
                </h3>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--primary-700)', fontWeight: 600 }}>
                  You've earned {totalXP.toLocaleString()} XP from achievements.
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}>
              <Zap size={16} style={{ color: 'var(--xp-gold)' }} fill="currentColor" />
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                +{totalXP.toLocaleString()} XP
              </span>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>earned</span>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <AchievementTabs
          categories={categories || ['All', 'Learning', 'Streaks', 'Mastery', 'Community']}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {loading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            <Skeleton variant="card" height="180px" count={6} />
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load achievements"
            message={error}
            onRetry={refetch}
          />
        ) : filteredAchievements.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {filteredAchievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No achievements in this category"
            description="Explore other categories or complete milestones to unlock new badges."
            actionText="View All"
            onAction={() => setActiveCategory('All')}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
