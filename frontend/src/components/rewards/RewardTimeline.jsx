import { CheckCircle2, Lock, Gift } from 'lucide-react';

export default function RewardTimeline({ rewards = [] }) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-title">
          <Gift size={18} style={{ color: 'var(--color-primary)' }} />
          <span>Reward Roadmap & Level Unlocks</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
        {rewards.map((tier) => {
          const isUnlocked = Boolean(tier.unlocked);
          const isCurrent = Boolean(tier.isCurrent);

          return (
            <div
              key={tier.level || tier.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                position: 'relative',
                opacity: isUnlocked ? 1 : 0.7,
              }}
            >
              {/* Level Indicator Bubble */}
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-xl)',
                  background: isCurrent
                    ? 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)'
                    : isUnlocked
                    ? '#ecfdf5'
                    : 'var(--color-surface-hover)',
                  color: isCurrent ? '#ffffff' : isUnlocked ? '#047857' : 'var(--color-text-muted)',
                  border: isCurrent
                    ? '2px solid var(--primary-500)'
                    : isUnlocked
                    ? '1.5px solid #a7f3d0'
                    : '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0,
                  boxShadow: isCurrent ? '0 0 0 4px rgba(124, 58, 237, 0.2)' : 'none',
                }}
              >
                {tier.icon || '🎁'}
              </div>

              {/* Tier Content Card */}
              <div
                style={{
                  flex: 1,
                  padding: '1.25rem',
                  background: isCurrent ? 'var(--primary-50)' : 'var(--color-bg)',
                  border: isCurrent ? '1.5px solid var(--primary-300)' : '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        background: isCurrent ? 'var(--color-primary)' : isUnlocked ? '#dcfce7' : 'var(--color-surface-hover)',
                        color: isCurrent ? '#ffffff' : isUnlocked ? '#047857' : 'var(--color-text-muted)',
                      }}
                    >
                      Level {tier.level}
                    </span>
                    <h4 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                      {tier.title}
                    </h4>
                  </div>

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: isUnlocked ? '#047857' : 'var(--color-text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    {isUnlocked ? <CheckCircle2 size={13} /> : <Lock size={13} />}
                    {isCurrent ? 'Current Tier' : isUnlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>

                <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '0.35rem' }}>
                  🎁 Reward: {tier.reward}
                </p>

                <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>
                  {tier.perk}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
