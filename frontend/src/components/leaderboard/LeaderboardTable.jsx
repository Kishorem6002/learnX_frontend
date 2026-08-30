import { Zap } from 'lucide-react';

export default function LeaderboardTable({ learners = [] }) {
  if (!learners || learners.length === 0) {
    return (
      <div className="dashboard-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        No learners ranked for this timeframe yet.
      </div>
    );
  }

  return (
    <div className="dashboard-card" style={{ padding: '0', overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '500px' }}>
          <thead>
            <tr
              style={{
                background: 'var(--color-bg)',
                borderBottom: '1px solid var(--color-border)',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              <th style={{ padding: '1rem 1.5rem', width: '80px' }}>Rank</th>
              <th style={{ padding: '1rem 1.5rem' }}>Learner</th>
              <th style={{ padding: '1rem 1.5rem' }}>Level Tier</th>
              <th style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>Total XP</th>
            </tr>
          </thead>

          <tbody>
            {learners.map((learner, idx) => {
              const isHighlight = Boolean(learner.isCurrentUser);
              const rank = learner.rank || idx + 1;
              const avatarChar = learner.avatar || learner.name?.charAt(0) || 'U';

              return (
                <tr
                  key={learner.id || rank}
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                    backgroundColor: isHighlight ? 'var(--primary-50)' : 'transparent',
                    fontWeight: isHighlight ? 700 : 500,
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  {/* Rank Column */}
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      {learner.badge ? (
                        <span style={{ fontSize: '18px' }}>{learner.badge}</span>
                      ) : (
                        <span
                          style={{
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 700,
                            color: 'var(--color-text-secondary)',
                            display: 'inline-block',
                            width: '24px',
                            textAlign: 'center',
                          }}
                        >
                          #{rank}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Learner Avatar & Name */}
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: 'var(--radius-full)',
                          background: isHighlight ? 'var(--primary-600)' : '#e2e8f0',
                          color: isHighlight ? '#ffffff' : 'var(--color-text-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        {avatarChar}
                      </div>

                      <div>
                        <div style={{ fontSize: 'var(--font-size-sm)', color: isHighlight ? 'var(--primary-900)' : 'var(--color-text-primary)' }}>
                          {learner.name}
                        </div>
                        {isHighlight && (
                          <span style={{ fontSize: '10px', color: 'var(--primary-700)', fontWeight: 700 }}>
                            You &bull; Active streak
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Level Tier */}
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '0.2rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        background: isHighlight ? 'var(--primary-100)' : 'var(--color-surface-hover)',
                        color: isHighlight ? 'var(--primary-700)' : 'var(--color-text-secondary)',
                      }}
                    >
                      Level {learner.level || 1} &bull; {learner.levelTitle || 'Learner'}
                    </span>
                  </td>

                  {/* XP Column */}
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 800,
                        color: isHighlight ? 'var(--primary-700)' : 'var(--color-text-primary)',
                      }}
                    >
                      <Zap size={14} style={{ color: 'var(--xp-gold)' }} fill="currentColor" />
                      {(learner.xp || 0).toLocaleString()} XP
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
