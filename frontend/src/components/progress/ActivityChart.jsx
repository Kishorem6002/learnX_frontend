import { BarChart3, Calendar } from 'lucide-react';

export default function ActivityChart({ weeklyActivity = [] }) {
  const maxHours = Math.max(...weeklyActivity.map((d) => d.hours), 5);

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-title">
          <BarChart3 size={18} style={{ color: 'var(--color-primary)' }} />
          <span>Weekly Learning Activity (Hours Studied)</span>
        </div>
        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Calendar size={12} /> This Week
        </span>
      </div>

      {/* Bar Chart Representation */}
      <div className="activity-bar-chart">
        {weeklyActivity.map((item) => {
          const heightPercent = Math.round((item.hours / maxHours) * 100);

          return (
            <div key={item.day} className="chart-bar-column">
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {item.hours}h
              </span>
              <div
                className="chart-bar-pillar"
                style={{ height: `${heightPercent}%` }}
                title={`${item.day}: ${item.hours} hours logged`}
              />
              <span className="chart-bar-day">{item.day}</span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: '1.25rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: 'var(--color-text-secondary)',
        }}
      >
        <span>Daily Target: <strong>2.0 hrs</strong></span>
        <span style={{ color: '#10b981', fontWeight: 700 }}>✓ Daily Goal Met (6 of 7 days)</span>
      </div>
    </div>
  );
}
