import { CheckCircle2, Circle, Target } from 'lucide-react';

export default function GoalCard({ goals = [] }) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-title">
          <Target size={18} style={{ color: 'var(--color-primary)' }} />
          <span>Upcoming Goals</span>
        </div>
      </div>

      <div className="goals-list">
        {goals.map((g) => (
          <div key={g.id} className="goal-item-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              {g.completed || g.current >= g.total ? (
                <CheckCircle2 size={18} style={{ color: '#10b981' }} />
              ) : (
                <Circle size={18} style={{ color: 'var(--color-text-muted)' }} />
              )}
              <span
                style={{
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 600,
                  color: g.completed ? 'var(--color-text-muted)' : 'var(--color-text-primary)',
                  textDecoration: g.completed ? 'line-through' : 'none',
                }}
              >
                {g.title}
              </span>
            </div>

            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: g.completed ? '#047857' : 'var(--primary-700)',
                background: g.completed ? '#ecfdf5' : 'var(--primary-50)',
                padding: '0.15rem 0.5rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              {g.current} / {g.total}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
