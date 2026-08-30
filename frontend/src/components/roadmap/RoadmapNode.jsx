import { Check, BookOpen, Clock, ArrowRight } from 'lucide-react';
import ProgressBar from '../common/ProgressBar';
import DepthCard from '../../3d/DepthCard';
import { Link } from 'react-router-dom';

export default function RoadmapNode({ milestone, isLast = false }) {
  const isCompleted = milestone.status === 'completed';
  const isInProgress = milestone.status === 'in-progress';
  const isLocked = milestone.status === 'locked';

  return (
    <div className="roadmap-timeline-stage" style={{ position: 'relative' }}>
      {/* Left indicator column with line */}
      <div className="roadmap-timeline-left">
        <div
          className={`stage-number-badge ${
            isCompleted ? 'completed' : isInProgress ? 'in-progress' : 'locked'
          }`}
          style={{
            background: isCompleted
              ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
              : isInProgress
              ? 'linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%)'
              : 'var(--color-surface-hover)',
            color: isCompleted || isInProgress ? '#ffffff' : 'var(--color-text-muted)',
            boxShadow: isInProgress
              ? '0 0 0 6px rgba(124, 58, 237, 0.25), 0 0 25px rgba(124, 58, 237, 0.5)'
              : isCompleted
              ? '0 0 15px rgba(16, 185, 129, 0.3)'
              : 'none',
          }}
        >
          {isCompleted ? <Check size={20} strokeWidth={3} /> : milestone.number}
        </div>
        {!isLast && (
          <div
            className="stage-line"
            style={{
              background: isCompleted
                ? '#10b981'
                : isInProgress
                ? 'linear-gradient(to bottom, var(--primary-600), var(--color-border))'
                : 'var(--color-border)',
            }}
          />
        )}
      </div>

      {/* Stage Content Card with Spatial Depth */}
      <div style={{ flex: 1 }}>
        <DepthCard maxTilt={4} scaleOnHover={1.015}>
          <div
            className={`roadmap-stage-card ${isInProgress ? 'in-progress' : ''}`}
            style={{
              background: isInProgress
                ? 'linear-gradient(135deg, #ffffff 0%, var(--primary-50) 100%)'
                : isLocked
                ? 'rgba(248, 250, 252, 0.8)'
                : 'var(--color-surface)',
              border: isInProgress
                ? '2px solid var(--primary-400)'
                : '1px solid var(--color-border)',
              boxShadow: isInProgress
                ? '0 12px 30px rgba(124, 58, 237, 0.15)'
                : 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: isCompleted
                        ? '#ecfdf5'
                        : isInProgress
                        ? 'var(--color-primary)'
                        : 'var(--color-surface-hover)',
                      color: isCompleted
                        ? '#047857'
                        : isInProgress
                        ? '#ffffff'
                        : 'var(--color-text-muted)',
                      boxShadow: isInProgress ? '0 0 10px rgba(124, 58, 237, 0.3)' : 'none',
                    }}
                  >
                    {isCompleted ? '✓ Completed' : isInProgress ? '🔥 Active Focus' : '🔒 Locked'}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Clock size={12} /> {milestone.estimatedDuration}
                  </span>
                </div>

                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                  {milestone.title}
                </h3>
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
                  {milestone.subtitle}
                </p>
              </div>

              <div style={{ textAlign: 'right', minWidth: '110px' }}>
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: isInProgress ? 'var(--color-primary)' : 'var(--color-text-primary)' }}>
                  {milestone.progress}%
                </span>
                <ProgressBar progress={milestone.progress} height={6} color={isInProgress ? 'var(--color-primary)' : isCompleted ? '#10b981' : undefined} />
              </div>
            </div>

            {/* Skills Covered in this Stage */}
            <div style={{ marginBottom: '1rem' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                Target Competencies:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
                {milestone.skills.map((skill) => (
                  <span
                    key={skill}
                    className="extracted-tag"
                    style={{
                      fontSize: '11px',
                      background: isInProgress ? 'var(--primary-100)' : 'var(--color-bg)',
                      color: isInProgress ? 'var(--primary-800)' : 'var(--color-text-primary)',
                      border: isInProgress ? '1px solid var(--primary-200)' : '1px solid var(--color-border)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Associated Courses */}
            {milestone.courses && milestone.courses.length > 0 && (
              <div
                style={{
                  padding: '0.875rem 1rem',
                  background: 'var(--color-bg)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                  Recommended Modules in this Stage:
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.4rem' }}>
                  {milestone.courses.map((course) => (
                    <div
                      key={course.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: 'var(--font-size-xs)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <BookOpen size={14} style={{ color: 'var(--color-primary)' }} />
                        <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                          {course.title}
                        </span>
                      </div>
                      <Link
                        to="/courses"
                        style={{ fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                      >
                        View Module <ArrowRight size={12} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DepthCard>
      </div>
    </div>
  );
}
