import ProgressBar from '../common/ProgressBar';
import { Layers } from 'lucide-react';

export default function SkillProgress({ skillBreakdown = [] }) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-title">
          <Layers size={18} style={{ color: 'var(--color-primary)' }} />
          <span>Skill Mastery & Proficiency Growth</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        {skillBreakdown.map((item) => (
          <div
            key={item.name}
            style={{
              padding: '1rem',
              background: 'var(--color-bg)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 700,
                marginBottom: '0.4rem',
              }}
            >
              <span style={{ color: 'var(--color-text-primary)' }}>{item.name}</span>
              <span style={{ color: item.color || 'var(--color-primary)' }}>{item.percentage}%</span>
            </div>
            <ProgressBar progress={item.percentage} color={item.color || 'var(--color-primary)'} height={6} />
          </div>
        ))}
      </div>
    </div>
  );
}
