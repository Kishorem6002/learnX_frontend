import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import { Sun, Moon, Laptop, Zap, Check } from 'lucide-react';

export default function ThemeSelector({ animationMode = 'standard', onAnimationChange }) {
  const themeContext = useContext(ThemeContext);
  const themeMode = themeContext?.themeMode || 'light';
  const setThemeMode = themeContext?.setThemeMode || (() => {});

  const themes = [
    {
      id: 'light',
      label: 'Light',
      subtext: 'Clean crisp daylight mode',
      icon: Sun,
      bg: '#ffffff',
      sidebar: '#f8fafc',
      accent: '#7c3aed',
    },
    {
      id: 'dark',
      label: 'Dark',
      subtext: 'Deep navy theme',
      icon: Moon,
      bg: '#0f172a',
      sidebar: '#090d16',
      accent: '#a855f7',
    },
    {
      id: 'system',
      label: 'System',
      subtext: 'Matches your OS theme',
      icon: Laptop,
      bg: 'linear-gradient(135deg, #ffffff 50%, #0f172a 50%)',
      sidebar: '#ede9fe',
      accent: '#6366f1',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* 1. Theme Color Presets */}
      <div>
        <label className="input-label" style={{ marginBottom: '0.75rem', display: 'block' }}>
          Theme
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {themes.map((t) => {
            const Icon = t.icon;
            const isSelected = themeMode === t.id;

            return (
              <div
                key={t.id}
                onClick={() => setThemeMode(t.id)}
                style={{
                  borderRadius: 'var(--radius-xl)',
                  border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  background: isSelected ? 'var(--primary-50)' : 'var(--color-surface)',
                  padding: '1.25rem 1rem',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  position: 'relative',
                }}
              >
                {/* Visual Mini Preview Window */}
                <div
                  style={{
                    height: '60px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    background: t.bg,
                    display: 'flex',
                    overflow: 'hidden',
                    marginBottom: '0.75rem',
                    position: 'relative',
                  }}
                >
                  <div style={{ width: '25%', background: t.sidebar, borderRight: '1px solid rgba(0,0,0,0.06)' }} />
                  <div style={{ flex: 1, padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ width: '60%', height: '6px', borderRadius: '3px', background: t.accent, opacity: 0.8 }} />
                    <div style={{ width: '40%', height: '5px', borderRadius: '3px', background: 'rgba(150, 150, 150, 0.3)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Icon size={14} style={{ color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)' }} />
                      <h4 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                        {t.label}
                      </h4>
                    </div>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '2px', display: 'block' }}>
                      {t.subtext}
                    </span>
                  </div>

                  {isSelected && (
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--color-primary)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={11} strokeWidth={3} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Animation & Motion Mode */}
      <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem' }}>
        <label className="input-label" style={{ marginBottom: '0.625rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Zap size={14} /> Motion & Animation
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div
            onClick={() => onAnimationChange?.('standard')}
            style={{
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-xl)',
              border: animationMode === 'standard' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
              background: animationMode === 'standard' ? 'var(--primary-50)' : 'var(--color-surface)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <h5 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                Standard Motion
              </h5>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                Smooth transitions and interactive micro-animations
              </span>
            </div>
            {animationMode === 'standard' && <Check size={16} style={{ color: 'var(--color-primary)' }} />}
          </div>

          <div
            onClick={() => onAnimationChange?.('reduced')}
            style={{
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-xl)',
              border: animationMode === 'reduced' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
              background: animationMode === 'reduced' ? 'var(--primary-50)' : 'var(--color-surface)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <h5 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                Reduced Motion
              </h5>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                Minimizes movement and transitions
              </span>
            </div>
            {animationMode === 'reduced' && <Check size={16} style={{ color: 'var(--color-primary)' }} />}
          </div>
        </div>
      </div>
    </div>
  );
}
