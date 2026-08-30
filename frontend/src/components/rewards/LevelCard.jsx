import ProgressBar from '../common/ProgressBar';
import DepthCard from '../../3d/DepthCard';
import { Zap, Flame, Shield, Sparkles } from 'lucide-react';

export default function LevelCard({ levelData }) {
  const currentXP = levelData?.currentXP ?? levelData?.currentPoints ?? 2450;
  const targetXP = levelData?.targetXP ?? 5000;
  const percent = Math.round((currentXP / targetXP) * 100);

  return (
    <DepthCard maxTilt={4} scaleOnHover={1.01}>
      <div
        className="dashboard-card"
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 60%, #1e1035 100%)',
          color: '#ffffff',
          padding: '2.5rem',
          marginBottom: '2rem',
          boxShadow: '0 20px 45px rgba(124, 58, 237, 0.25)',
          borderRadius: 'var(--radius-3xl)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>

          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255, 255, 255, 0.12)',
                padding: '0.25rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 700,
                marginBottom: '0.75rem',
                color: '#c4b5fd',
              }}
            >
              <Sparkles size={14} /> Tier Progression
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: '#ffffff' }}>
                LEVEL {levelData.currentLevel}
              </span>
              <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600, color: '#c4b5fd' }}>
                &bull; {levelData.levelTitle}
              </span>
            </div>

            <p style={{ fontSize: 'var(--font-size-sm)', color: '#cbd5e1', marginBottom: '1.5rem', maxWidth: '500px' }}>
              You're only <strong style={{ color: '#fbbf24' }}>{levelData.xpRemaining} XP</strong> away from unlocking <strong>Level 8: Senior Specialist</strong> and advanced architectural tracks!
            </p>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: '0.35rem' }}>
                <span style={{ color: '#cbd5e1' }}>XP to Next Tier</span>
                <span style={{ color: '#fbbf24' }}>{levelData.currentXP.toLocaleString()} / {levelData.targetXP.toLocaleString()} XP ({percent}%)</span>
              </div>
              <ProgressBar progress={percent} height={10} color="#fbbf24" />
            </div>
          </div>

          {/* Level Perks Badge Box */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(12px)',
              borderRadius: 'var(--radius-2xl)',
              padding: '1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#c4b5fd', letterSpacing: '0.05em' }}>
              Current Level Privileges
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginTop: '0.75rem', fontSize: 'var(--font-size-xs)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Zap size={14} style={{ color: '#fbbf24' }} fill="currentColor" />
                <span>1.25x XP Streak Multipliers active</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Shield size={14} style={{ color: '#86efac' }} />
                <span>Verified Explorer Profile Badge</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Flame size={14} style={{ color: '#f87171' }} fill="#f87171" />
                <span>Streak Freeze Safeguard (1 saved)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DepthCard>
  );
}
