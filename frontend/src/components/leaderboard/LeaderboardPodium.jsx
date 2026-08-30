import DepthCard from '../../3d/DepthCard';
import { Zap, Crown } from 'lucide-react';

export default function LeaderboardPodium({ topThree = [] }) {
  if (!topThree || topThree.length < 3) return null;

  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  return (
    <div
      className="leaderboard-podium-container animate-fade-in"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem',
        alignItems: 'flex-end',
        marginBottom: '2.5rem',
        padding: '1.5rem 0',
      }}
    >
      {/* 2nd Place Podium */}
      <DepthCard maxTilt={6} scaleOnHover={1.03}>
        <div
          style={{
            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(241, 245, 249, 0.9) 100%)',
            border: '2px solid #cbd5e1',
            borderRadius: 'var(--radius-2xl)',
            padding: '1.75rem 1.25rem',
            textAlign: 'center',
            boxShadow: '0 12px 25px rgba(0, 0, 0, 0.06)',
            position: 'relative',
            minHeight: '240px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: '28px', marginBottom: '0.25rem' }}>🥈</div>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: 'var(--radius-full)',
                background: '#e2e8f0',
                color: '#334155',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                fontSize: 'var(--font-size-base)',
                fontWeight: 800,
                border: '3px solid #94a3b8',
              }}
            >
              {second?.avatar || second?.name?.charAt(0) || '2'}
            </div>
            <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              {second?.name}
            </h4>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>
              Level {second?.level || 1} &bull; {second?.levelTitle || 'Learner'}
            </span>
          </div>

          <div style={{ background: '#f1f5f9', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-full)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', margin: '0 auto' }}>
            <Zap size={14} style={{ color: 'var(--xp-gold)' }} fill="currentColor" />
            <strong style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)' }}>
              {(second?.xp || 0).toLocaleString()} XP
            </strong>
          </div>
        </div>
      </DepthCard>

      {/* 1st Place Champion Podium */}
      <DepthCard maxTilt={8} scaleOnHover={1.04}>
        <div
          style={{
            background: 'linear-gradient(180deg, #fef3c7 0%, #ffffff 100%)',
            border: '2.5px solid #f59e0b',
            borderRadius: 'var(--radius-3xl)',
            padding: '2.25rem 1.5rem',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(245, 158, 11, 0.25)',
            position: 'relative',
            minHeight: '280px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: '#f59e0b', color: '#ffffff', padding: '0.2rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.3rem', boxShadow: '0 4px 10px rgba(245, 158, 11, 0.4)', whiteSpace: 'nowrap' }}>
            <Crown size={13} fill="currentColor" /> COHORT LEADER
          </div>

          <div>
            <div style={{ fontSize: '36px', marginBottom: '0.25rem', marginTop: '0.5rem' }}>🥇</div>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: 'var(--radius-full)',
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                fontSize: 'var(--font-size-lg)',
                fontWeight: 800,
                border: '4px solid #ffffff',
                boxShadow: '0 8px 16px rgba(245, 158, 11, 0.35)',
              }}
            >
              {first?.avatar || first?.name?.charAt(0) || '1'}
            </div>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              {first?.name}
            </h3>
            <span style={{ fontSize: '11px', color: '#b45309', fontWeight: 700 }}>
              Level {first?.level || 1} &bull; {first?.levelTitle || 'Champion'}
            </span>
          </div>

          <div style={{ background: '#fef3c7', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', margin: '0 auto', border: '1px solid #fde68a' }}>
            <Zap size={15} style={{ color: '#d97706' }} fill="currentColor" />
            <strong style={{ fontSize: 'var(--font-size-sm)', color: '#92400e' }}>
              {(first?.xp || 0).toLocaleString()} XP
            </strong>
          </div>
        </div>
      </DepthCard>

      {/* 3rd Place Podium */}
      <DepthCard maxTilt={6} scaleOnHover={1.03}>
        <div
          style={{
            background: third?.isCurrentUser
              ? 'linear-gradient(180deg, var(--primary-50) 0%, #ffffff 100%)'
              : 'linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(241, 245, 249, 0.9) 100%)',
            border: third?.isCurrentUser ? '2.5px solid var(--color-primary)' : '2px solid #fed7aa',
            borderRadius: 'var(--radius-2xl)',
            padding: '1.75rem 1.25rem',
            textAlign: 'center',
            boxShadow: third?.isCurrentUser ? '0 12px 30px rgba(124, 58, 237, 0.2)' : '0 12px 25px rgba(0, 0, 0, 0.06)',
            position: 'relative',
            minHeight: '220px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {third?.isCurrentUser && (
            <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-primary)', color: '#ffffff', padding: '0.15rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '10px', fontWeight: 800 }}>
              YOU
            </div>
          )}

          <div>
            <div style={{ fontSize: '28px', marginBottom: '0.25rem' }}>🥉</div>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: 'var(--radius-full)',
                background: third?.isCurrentUser ? 'var(--primary-600)' : '#fed7aa',
                color: third?.isCurrentUser ? '#ffffff' : '#9a3412',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                fontSize: 'var(--font-size-base)',
                fontWeight: 800,
                border: '3px solid #ffffff',
              }}
            >
              {third?.avatar || third?.name?.charAt(0) || '3'}
            </div>
            <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              {third?.name}
            </h4>
            <span style={{ fontSize: '11px', color: third?.isCurrentUser ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 700 }}>
              Level {third?.level || 1} &bull; {third?.levelTitle || 'Learner'}
            </span>
          </div>

          <div style={{ background: third?.isCurrentUser ? 'var(--primary-100)' : '#fff7ed', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-full)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', margin: '0 auto' }}>
            <Zap size={14} style={{ color: 'var(--xp-gold)' }} fill="currentColor" />
            <strong style={{ fontSize: 'var(--font-size-xs)', color: third?.isCurrentUser ? 'var(--primary-900)' : '#9a3412' }}>
              {(third?.xp || 0).toLocaleString()} XP
            </strong>
          </div>
        </div>
      </DepthCard>
    </div>
  );
}
