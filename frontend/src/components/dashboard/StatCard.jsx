import { TrendingUp } from 'lucide-react';

export default function StatCard({
  icon: Icon,
  iconBg = 'var(--primary-100)',
  iconColor = 'var(--primary-700)',
  value,
  label,
  trend,
  trendPositive = true,
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div
          className="stat-card-icon-wrapper"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {Icon && <Icon size={20} />}
        </div>

        {trend && (
          <span
            className="stat-card-trend"
            style={{
              backgroundColor: trendPositive ? '#ecfdf5' : '#fee2e2',
              color: trendPositive ? '#047857' : '#b91c1c',
            }}
          >
            <TrendingUp size={12} /> {trend}
          </span>
        )}
      </div>

      <div>
        <div className="stat-card-val">{value}</div>
        <div className="stat-card-lbl">{label}</div>
      </div>
    </div>
  );
}
