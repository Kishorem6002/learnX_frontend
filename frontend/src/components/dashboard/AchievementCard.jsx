import { Trophy, Zap } from 'lucide-react';

export default function AchievementCard({ achievements = [] }) {
  const displayList = achievements.slice(0, 3);

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-title">
          <Trophy size={18} style={{ color: 'var(--xp-gold)' }} />
          <span>Recent Achievements</span>
        </div>
      </div>

      <div className="achievements-grid">
        {displayList.map((ach) => (
          <div key={ach.id} className="achievement-row">
            <div className="achievement-icon-box">
              {ach.icon}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h4 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                  {ach.title}
                </h4>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '11px', fontWeight: 700, color: 'var(--xp-gold)' }}>
                  <Zap size={11} fill="currentColor" /> +{ach.xpReward} XP
                </span>
              </div>
              <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
                {ach.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
