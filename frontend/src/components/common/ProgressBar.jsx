export default function ProgressBar({
  progress = 0,
  max = 100,
  height = 8,
  showLabel = false,
  color = 'var(--primary-600)',
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((progress / max) * 100)));
  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: 'var(--color-surface-hover)',
          borderRadius: '9999px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${color} 0%, var(--primary-500) 100%)`,
            borderRadius: '9999px',
            transition: 'width 400ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>
      {showLabel && (
        <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-secondary)', marginTop: '4px', display: 'block' }}>
          {percentage}%
        </span>
      )}
    </div>
  );
}
