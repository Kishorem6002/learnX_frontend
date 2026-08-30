import DashboardLayout from '../../layouts/DashboardLayout';
import ProgressOverview from '../../components/progress/ProgressOverview';
import ActivityChart from '../../components/progress/ActivityChart';
import LearningStats from '../../components/progress/LearningStats';
import SkillProgress from '../../components/progress/SkillProgress';
import Skeleton from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import useProgress from '../../hooks/useProgress';
import { TrendingUp } from 'lucide-react';

export default function Progress() {
  const { progress, activityLogs, skillProgress, loading, error, refetch } = useProgress();

  return (
    <DashboardLayout>
      <div className="progress-page-container animate-fade-in">
        {/* Page Title */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <TrendingUp size={22} style={{ color: 'var(--color-primary)' }} />
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
              Progress
            </h1>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Track study hours, milestone completion, skill proficiencies, and habit streaks.
          </p>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Skeleton variant="card" height="260px" />
            <Skeleton variant="card" height="120px" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
              <Skeleton variant="card" height="300px" />
              <Skeleton variant="card" height="300px" />
            </div>
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load progress telemetry"
            message={error}
            onRetry={refetch}
          />
        ) : (
          <>
            {/* Top Progress Overview Banner */}
            <div style={{ marginBottom: '2rem' }}>
              <ProgressOverview
                overallProgress={progress?.overallProgress ?? 72}
                stats={progress?.stats || {}}
              />
            </div>

            {/* Metric Cards Row */}
            <LearningStats stats={progress?.stats || {}} />

            {/* Activity Chart & Skill Progress */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem', marginTop: '1.75rem' }}>
              <ActivityChart weeklyActivity={activityLogs || []} />
              <SkillProgress skillBreakdown={skillProgress || []} />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
