import { Link } from 'react-router-dom';
import { Check, Lock, ArrowRight, Sparkles, Flame } from 'lucide-react';

export default function RoadmapPreview({ roadmap }) {
  const milestones = roadmap?.milestones || [];

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-title">
          <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
          <span>YOUR LEARNING ROADMAP</span>
        </div>
        <Link
          to="/roadmap"
          style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}
        >
          View Full Roadmap <ArrowRight size={14} />
        </Link>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <h4 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', marginBottom: '0.25rem' }}>
          {roadmap?.goalTitle || 'Full Stack Developer Pathway'}
        </h4>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
          Target: {roadmap?.targetRole || 'Full Stack Engineer'} &bull; Est: {roadmap?.estimatedJourney || '6-8 Months'}
        </span>
      </div>

      {/* Sequence Timeline */}
      <div className="roadmap-preview-sequence">
        {milestones.map((m, idx) => {
          const isCompleted = m.status === 'completed';
          const isInProgress = m.status === 'in-progress';

          return (
            <div key={m.id} style={{ display: 'flex', alignItems: 'center' }}>
              <div className="roadmap-seq-node">
                <div
                  className={`roadmap-node-circle ${
                    isCompleted ? 'completed' : isInProgress ? 'in-progress' : 'locked'
                  }`}
                >
                  {isCompleted ? (
                    <Check size={18} strokeWidth={3} />
                  ) : isInProgress ? (
                    <Flame size={18} style={{ color: 'var(--color-primary)' }} />
                  ) : (
                    <Lock size={16} />
                  )}
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: isInProgress
                      ? 'var(--color-primary)'
                      : isCompleted
                      ? '#047857'
                      : 'var(--color-text-muted)',
                  }}
                >
                  {m.number} {m.title.split(' ')[0]}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>
                  {m.progress}%
                </span>
              </div>

              {idx < milestones.length - 1 && (
                <div className="roadmap-seq-arrow">
                  <ArrowRight size={16} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
