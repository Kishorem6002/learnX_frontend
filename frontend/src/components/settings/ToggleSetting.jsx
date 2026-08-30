export default function ToggleSetting({ label, description, checked, onChange, disabled = false }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.875rem 0',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ paddingRight: '1rem' }}>
        <h4 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
          {label}
        </h4>
        {description && (
          <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
            {description}
          </p>
        )}
      </div>

      <label
        style={{
          position: 'relative',
          display: 'inline-block',
          width: '44px',
          height: '24px',
          flexShrink: 0,
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          disabled={disabled}
          style={{ opacity: 0, width: 0, height: 0 }}
        />
        <span
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: checked ? 'var(--color-primary)' : '#cbd5e1',
            borderRadius: '9999px',
            transition: 'background-color 0.2s ease',
          }}
        >
          <span
            style={{
              position: 'absolute',
              content: '""',
              height: '18px',
              width: '18px',
              left: checked ? '23px' : '3px',
              bottom: '3px',
              backgroundColor: '#ffffff',
              borderRadius: '50%',
              transition: 'left 0.2s ease',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }}
          />
        </span>
      </label>
    </div>
  );
}
