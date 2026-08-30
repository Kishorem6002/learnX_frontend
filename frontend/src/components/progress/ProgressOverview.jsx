import LearningOrb from '../../3d/LearningOrb';
import DepthCard from '../../3d/DepthCard';
import { TrendingUp, Flame, Zap, Activity } from 'lucide-react';

export default function ProgressOverview({ overallProgress = 72, stats }) {
  const hours = stats?.hoursLearned ?? 48.5;
  const coursesCount = stats?.coursesCompleted ?? 8;
  const streak = stats?.currentStreak ?? 12;
  const xp = stats?.xp ?? 2450;

  return (
    <DepthCard maxTilt={3} scaleOnHover={1.01}>
      <div
        className="dashboard-card"
        style={{
          padding: '2.5rem',
          background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 70%, #1e1035 100%)',
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 'var(--radius-3xl)',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.25)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left: Interactive Learning Orb + Radial Progress Meter */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '2rem 1.5rem',
              background: 'rgba(255, 255, 255, 0.07)',
              backdropFilter: 'blur(16px)',
              borderRadius: 'var(--radius-3xl)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              position: 'relative',
            }}
          >
            <div style={{ position: 'relative', width: '180px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
                <LearningOrb size={170} color={0xa855f7} />
              </div>

              <div
                style={{
                  position: 'relative',
                  zIndex: 3,
                  width: '90px',
                  height: '90px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(168, 85, 247, 0.5)',
                  boxShadow: '0 0 25px rgba(168, 85, 247, 0.4)',
                }}
              >
                <span style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>
                  {overallProgress}%
                </span>
                <span style={{ fontSize: '9px', fontWeight: 800, textTransform: 'uppercase', color: '#c4b5fd', letterSpacing: '0.05em', marginTop: '2px' }}>
                  Complete
                </span>
              </div>
            </div>

            <h3 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: '#ffffff' }}>
              Learning Track Velocity
            </h3>
            <span style={{ fontSize: '11px', color: '#38bdf8', fontWeight: 600, marginTop: '0.2rem' }}>
              ✦ Paced for Target Mastery
            </span>
          </div>

          {/* Right: Telemetry Hub Recap */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255, 255, 255, 0.12)',
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '11px',
                fontWeight: 700,
                color: '#c4b5fd',
                marginBottom: '0.75rem',
              }}
            >
              <Activity size={13} /> Real-Time Learning Command Center
            </div>

            <h2 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
              Steady Mastery Progress
            </h2>

            <p style={{ fontSize: 'var(--font-size-xs)', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              You have logged <strong>{hours} hours</strong> of focused study and completed <strong>{coursesCount} modules</strong>. Your consistency is driving steady milestone progress.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-xl)', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
                <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Streak Continuity</span>
                <strong style={{ fontSize: 'var(--font-size-base)', color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                  <Flame size={15} fill="#f87171" /> {streak} Days
                </strong>
              </div>

              <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-xl)', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
                <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Weekly Velocity</span>
                <strong style={{ fontSize: 'var(--font-size-base)', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                  <TrendingUp size={15} /> Active
                </strong>
              </div>

              <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-xl)', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
                <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Total Accrued XP</span>
                <strong style={{ fontSize: 'var(--font-size-base)', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                  <Zap size={15} fill="currentColor" /> {xp.toLocaleString()} XP
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DepthCard>
  );
}
