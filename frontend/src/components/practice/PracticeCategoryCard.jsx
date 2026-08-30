import ProgressBar from '../common/ProgressBar';
import DepthCard from '../../3d/DepthCard';
import { Binary, Code2, Globe, Database, Cpu, Sparkles, ArrowRight } from 'lucide-react';

const ICON_MAP = {
  Binary,
  Code2,
  Globe,
  Database,
  Cpu,
  Sparkles,
};

export default function PracticeCategoryCard({ category, onSelect }) {
  const Icon = ICON_MAP[category.icon] || Code2;
  const progressPercent = Math.round((category.completedProblems / category.totalProblems) * 100);

  return (
    <DepthCard maxTilt={5} scaleOnHover={1.02}>
      <div
        className="dashboard-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          cursor: 'pointer',
          marginBottom: 0,
          height: '100%',
        }}
        onClick={() => onSelect?.(category)}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.875rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--primary-50)',
                color: category.color || 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon size={22} />
            </div>

            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                padding: '0.2rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                background: 'var(--color-surface-hover)',
                color: 'var(--color-text-secondary)',
              }}
            >
              {category.difficulty}
            </span>
          </div>

          <h3 style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', marginBottom: '0.25rem' }}>
            {category.title}
          </h3>

          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
            {category.description}
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.35rem' }}>
            <span>{category.completedProblems} / {category.totalProblems} completed</span>
            <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{progressPercent}%</span>
          </div>
          <ProgressBar progress={progressPercent} height={6} color={category.color} />

          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-primary)' }}>
            <span>Practice Problems</span> <ArrowRight size={14} style={{ marginLeft: '4px' }} />
          </div>
        </div>
      </div>
    </DepthCard>
  );
}
