import ProgressBar from '../common/ProgressBar';
import { Compass, Sparkles } from 'lucide-react';

export default function RoadmapHeader({ roadmap }) {
  const goalTitle = roadmap?.goalTitle || 'Full-Stack Web & AI Specialist Pathway';
  const targetRole = roadmap?.targetRole || 'Full-Stack Developer';
  const currentLevel = roadmap?.currentLevel || 'Intermediate';
  const estimatedJourney = roadmap?.estimatedJourney || '6 Months (24 Weeks)';
  const weeklyCommitment = roadmap?.weeklyCommitment || '10-12 hrs / week';
  const completionPercentage = roadmap?.completionPercentage ?? 65;

  return (
    <div className="dashboard-card" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--primary-100)',
              color: 'var(--primary-700)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Compass size={20} />
          </div>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Personalized Career Pathway
            </span>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)', marginTop: '0.15rem' }}>
              {goalTitle}
            </h1>
          </div>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'var(--primary-50)',
            border: '1px solid var(--primary-200)',
            padding: '0.35rem 0.75rem',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 700,
            color: 'var(--primary-700)',
          }}
        >
          <Sparkles size={14} /> AI Calibrated
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1.25rem',
          padding: '1.25rem',
          background: 'var(--color-bg)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Target Role</span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {targetRole}
          </p>
        </div>

        <div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Current Level</span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-primary)', marginTop: '0.2rem' }}>
            {currentLevel}
          </p>
        </div>

        <div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Estimated Duration</span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {estimatedJourney}
          </p>
        </div>

        <div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Weekly Pace</span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {weeklyCommitment}
          </p>
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: '0.4rem' }}>
          <span style={{ color: 'var(--color-text-secondary)' }}>Overall Roadmap Progress</span>
          <span style={{ color: 'var(--color-primary)' }}>{completionPercentage}% Completed</span>
        </div>
        <ProgressBar progress={completionPercentage} height={8} />
      </div>
    </div>
  );
}
