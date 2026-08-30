export default function SettingsSection({ icon: Icon, title, description, children }) {
  return (
    <div className="dashboard-card" style={{ marginBottom: '1.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.35rem' }}>
        {Icon && (
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--primary-50)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon size={18} />
          </div>
        )}
        <h3 style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>
          {title}
        </h3>
      </div>

      {description && (
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: '1.25rem' }}>
          {description}
        </p>
      )}

      <div>{children}</div>
    </div>
  );
}
