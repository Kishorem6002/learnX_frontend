import { Clock, BookCheck, TrendingUp, Code2, Flame } from 'lucide-react';

export default function LearningStats({ stats }) {
  if (!stats) return null;

  const statItems = [
    {
      label: 'Hours Learned',
      value: `${stats.hoursLearned} hrs`,
      icon: Clock,
      color: 'var(--color-primary)',
      bg: 'var(--primary-100)',
      sub: stats.hoursLearnedDelta,
    },
    {
      label: 'Courses Completed',
      value: `${stats.coursesCompleted} of ${stats.coursesTotal}`,
      icon: BookCheck,
      color: '#10b981',
      bg: '#ecfdf5',
      sub: '66% Completion Rate',
    },
    {
      label: 'Skills Improved',
      value: `${stats.skillsImproved} Skills`,
      icon: TrendingUp,
      color: '#0ea5e9',
      bg: '#e0f2fe',
      sub: '+4 this month',
    },
    {
      label: 'Problems Solved',
      value: `${stats.problemsSolved}`,
      icon: Code2,
      color: '#8b5cf6',
      bg: '#ede9fe',
      sub: 'Algorithm & Code labs',
    },
    {
      label: 'Current Streak',
      value: `${stats.currentStreak} Days 🔥`,
      icon: Flame,
      color: '#ef4444',
      bg: '#fee2e2',
      sub: `Best: ${stats.streakMax} Days`,
    },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}
    >
      {statItems.map((st) => {
        const Icon = st.icon;

        return (
          <div
            key={st.label}
            className="stat-card"
            style={{ padding: '1.25rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-lg)',
                  background: st.bg,
                  color: st.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={18} />
              </div>
              <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                {st.sub}
              </span>
            </div>

            <div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                {st.value}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600, marginTop: '0.15rem' }}>
                {st.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
