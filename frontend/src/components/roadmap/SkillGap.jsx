import ProgressBar from '../common/ProgressBar';
import { CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';

export default function SkillGap({ skillAnalysis }) {
  if (!skillAnalysis) return null;

  return (
    <div className="dashboard-card" style={{ marginTop: '2rem' }}>
      <div className="dashboard-card-header">
        <div>
          <h3 style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>
            Your Skill Gap & Competency Analysis
          </h3>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
            Identified strengths, progressing competencies, and focus target areas mapped to your career goal.
          </p>
        </div>
      </div>

      <div className="skill-gap-grid">
        {/* Strong Skills */}
        <div className="skill-gap-column" style={{ borderTop: '3px solid #10b981' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', color: '#047857' }}>
            <CheckCircle2 size={16} />
            <h4 style={{ fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Strong Skills ({skillAnalysis.strong.length})
            </h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {skillAnalysis.strong.map((s) => (
              <div key={s.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 600, marginBottom: '0.2rem' }}>
                  <span style={{ color: 'var(--color-text-primary)' }}>{s.name}</span>
                  <span style={{ color: '#047857' }}>{s.proficiency}%</span>
                </div>
                <ProgressBar progress={s.proficiency} color="#10b981" height={5} />
              </div>
            ))}
          </div>
        </div>

        {/* Developing Skills */}
        <div className="skill-gap-column" style={{ borderTop: '3px solid var(--color-primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', color: 'var(--primary-700)' }}>
            <TrendingUp size={16} />
            <h4 style={{ fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Developing ({skillAnalysis.developing.length})
            </h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {skillAnalysis.developing.map((s) => (
              <div key={s.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 600, marginBottom: '0.2rem' }}>
                  <span style={{ color: 'var(--color-text-primary)' }}>{s.name}</span>
                  <span style={{ color: 'var(--color-primary)' }}>{s.proficiency}%</span>
                </div>
                <ProgressBar progress={s.proficiency} color="var(--primary-600)" height={5} />
              </div>
            ))}
          </div>
        </div>

        {/* Needs Focus */}
        <div className="skill-gap-column" style={{ borderTop: '3px solid #f59e0b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', color: '#b45309' }}>
            <AlertCircle size={16} />
            <h4 style={{ fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Needs Focus ({skillAnalysis.needsFocus.length})
            </h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {skillAnalysis.needsFocus.map((s) => (
              <div key={s.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 600, marginBottom: '0.2rem' }}>
                  <span style={{ color: 'var(--color-text-primary)' }}>{s.name}</span>
                  <span style={{ color: '#b45309' }}>{s.proficiency}%</span>
                </div>
                <ProgressBar progress={s.proficiency} color="#f59e0b" height={5} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
