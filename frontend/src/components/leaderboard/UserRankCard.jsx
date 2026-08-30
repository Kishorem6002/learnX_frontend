import { Zap } from 'lucide-react';

export default function UserRankCard({ userStats }) {
  if (!userStats) return null;

  const rank = userStats.rank || 1;
  const xp = userStats.xp || 0;
  const level = userStats.level || 1;
  const levelTitle = userStats.levelTitle || 'Learner';
  const nextRankXPDiff = userStats.nextRankXPDiff || 150;

  return (
    <div
      className="dashboard-card"
      style={{
        background: 'linear-gradient(135deg, var(--primary-700) 0%, var(--primary-900) 100%)',
        color: '#ffffff',
        padding: '1.75rem 2rem',
        marginBottom: '2rem',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        {/* Current Rank */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: 'var(--radius-xl)',
              background: 'rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
            }}
          >
            {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '🎖️'}
          </div>
          <div>
            <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)', textTransform: 'uppercase', fontWeight: 700 }}>
              Your Rank
            </span>
            <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
              #{rank}
            </div>
            <span style={{ fontSize: '11px', color: '#86efac', fontWeight: 600 }}>
              Active learner cohort
            </span>
          </div>
        </div>

        {/* Current XP */}
        <div>
          <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)', textTransform: 'uppercase', fontWeight: 700 }}>
            Total Earned XP
          </span>
          <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Zap size={20} fill="currentColor" /> {xp.toLocaleString()} XP
          </div>
          <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.8)' }}>
            Level {level} &bull; {levelTitle}
          </span>
        </div>

        {/* Distance to Next Rank */}
        <div>
          <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)', textTransform: 'uppercase', fontWeight: 700 }}>
            Next Tier Target
          </span>
          <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: '#ffffff' }}>
            +{nextRankXPDiff.toLocaleString()} XP needed
          </div>
          <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>
            Complete coding exercises or milestones
          </span>
        </div>
      </div>
    </div>
  );
}
