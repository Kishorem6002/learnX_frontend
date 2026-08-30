import ProgressBar from '../common/ProgressBar';
import DepthCard from '../../3d/DepthCard';
import { Zap, CheckCircle2, Lock, Clock } from 'lucide-react';

export default function AchievementCard({ achievement }) {
  const isCompleted = achievement.status === 'completed';
  const isInProgress = achievement.status === 'in-progress';
  const isLocked = achievement.status === 'locked';

  const progressPercent = achievement.progressMax
    ? Math.round((achievement.progress / achievement.progressMax) * 100)
    : 0;

  return (
    <DepthCard maxTilt={6} scaleOnHover={1.03}>
      <div
        className="dashboard-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          marginBottom: 0,
          height: '100%',
          opacity: isLocked ? 0.75 : 1,
          border: isCompleted
            ? '1.5px solid #a7f3d0'
            : isInProgress
            ? '1.5px solid var(--primary-300)'
            : '1px solid var(--color-border)',
          background: isCompleted ? 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)' : 'var(--color-surface)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.875rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-xl)',
                background: isCompleted ? '#dcfce7' : isInProgress ? 'var(--primary-100)' : 'var(--color-surface-hover)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                boxShadow: isCompleted ? '0 4px 12px rgba(16, 185, 129, 0.25)' : 'none',
                transition: 'transform 0.3s ease',
              }}
            >
              {achievement.icon}
            </div>

            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                padding: '0.2rem 0.55rem',
                borderRadius: 'var(--radius-full)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                background: isCompleted ? '#dcfce7' : isInProgress ? 'var(--primary-50)' : 'var(--color-surface-hover)',
                color: isCompleted ? '#047857' : isInProgress ? 'var(--primary-700)' : 'var(--color-text-muted)',
              }}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 size={12} /> Completed
                </>
              ) : isInProgress ? (
                <>
                  <Clock size={12} /> In Progress
                </>
              ) : (
                <>
                  <Lock size={12} /> Locked
                </>
              )}
            </span>
          </div>

          <h3 style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', marginBottom: '0.25rem' }}>
            {achievement.title}
          </h3>

          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
            {achievement.description}
          </p>
        </div>

        <div>
          {isInProgress && (
            <div style={{ marginBottom: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>
                <span>Progress</span>
                <span>{achievement.progress} / {achievement.progressMax}</span>
              </div>
              <ProgressBar progress={progressPercent} height={5} />
            </div>
          )}

          {isCompleted && (
            <div style={{ fontSize: '11px', color: '#047857', fontWeight: 600, marginBottom: '0.75rem' }}>
              ✓ Unlocked on {achievement.unlockedAt || 'Recently'}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--color-border)',
              fontSize: '11px',
            }}
          >
            <span style={{ color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 700, fontSize: '10px' }}>
              {achievement.category}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--xp-gold)', fontWeight: 700 }}>
              <Zap size={12} fill="currentColor" /> +{achievement.xpReward} XP
            </span>
          </div>
        </div>
      </div>
    </DepthCard>
  );
}
