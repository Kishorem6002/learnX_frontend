import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, PlayCircle, Lock, Clock } from 'lucide-react';

export default function CourseCurriculum({ curriculum = [] }) {
  const [openModules, setOpenModules] = useState(() => {
    // Open first 2 modules by default
    return curriculum.reduce((acc, m, idx) => {
      if (idx < 2) acc[m.id] = true;
      return acc;
    }, {});
  });

  const toggleModule = (modId) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <h3 className="dashboard-card-title">Course Curriculum & Modules</h3>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
          {curriculum.length} Modules &bull; Self-Paced
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {curriculum.map((module) => {
          const isOpen = openModules[module.id];
          const isCompleted = module.status === 'completed';
          const isInProgress = module.status === 'in-progress';

          return (
            <div
              key={module.id}
              style={{
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                background: 'var(--color-surface)',
              }}
            >
              {/* Module Header Toggle */}
              <div
                onClick={() => toggleModule(module.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem',
                  background: isInProgress ? 'var(--primary-50)' : 'var(--color-bg)',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {isCompleted ? (
                    <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  ) : isInProgress ? (
                    <PlayCircle size={18} style={{ color: 'var(--color-primary)' }} />
                  ) : (
                    <Lock size={16} style={{ color: 'var(--color-text-muted)' }} />
                  )}
                  <div>
                    <h4 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                      {module.title}
                    </h4>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <Clock size={11} /> {module.duration} &bull; {module.lessons?.length || 0} Lessons
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      padding: '0.15rem 0.5rem',
                      borderRadius: 'var(--radius-full)',
                      background: isCompleted ? '#ecfdf5' : isInProgress ? '#ede9fe' : 'var(--color-surface-hover)',
                      color: isCompleted ? '#047857' : isInProgress ? 'var(--primary-700)' : 'var(--color-text-muted)',
                    }}
                  >
                    {module.status}
                  </span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {/* Module Lessons Accordion Body */}
              {isOpen && module.lessons && (
                <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {module.lessons.map((lesson, lIdx) => (
                      <div
                        key={lIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--color-bg)',
                          fontSize: 'var(--font-size-xs)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {lesson.completed ? (
                            <CheckCircle2 size={14} style={{ color: '#10b981' }} />
                          ) : (
                            <PlayCircle size={14} style={{ color: 'var(--color-primary)' }} />
                          )}
                          <span style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
                            {lesson.title}
                          </span>
                        </div>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}>
                          {lesson.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
