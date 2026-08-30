import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import LearningOrb from '../../3d/LearningOrb';
import { Star, Clock, BarChart2, PlayCircle, Sparkles, BookCheck } from 'lucide-react';

export default function CourseHero({ course, onContinue }) {
  if (!course) return null;

  return (
    <div
      className="dashboard-card"
      style={{
        padding: '2.5rem',
        marginBottom: '2rem',
        background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 70%, #172554 100%)',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.2fr', gap: '2rem', alignItems: 'center', position: 'relative', zIndex: 2 }}>
        <div>
          {course.recommended && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'rgba(245, 158, 11, 0.2)',
                color: '#fbbf24',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 700,
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-full)',
                marginBottom: '0.75rem',
              }}
            >
              <Sparkles size={13} /> {course.recommendationReason || 'Recommended for your career path'}
            </div>
          )}

          <span style={{ fontSize: 'var(--font-size-xs)', color: '#94a3b8', fontWeight: 600, display: 'block' }}>
            {course.provider} &bull; {course.category}
          </span>

          <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: '#ffffff', margin: '0.35rem 0 0.75rem 0' }}>
            {course.title}
          </h1>

          <p style={{ fontSize: 'var(--font-size-sm)', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.25rem' }}>
            {course.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 'var(--font-size-sm)', fontWeight: 700 }}>
              <Star size={16} fill="#f59e0b" stroke="#f59e0b" />
              <span>{course.rating}</span>
              <span style={{ color: '#94a3b8', fontWeight: 400 }}>({course.reviewsCount} reviews)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 'var(--font-size-sm)', color: '#cbd5e1' }}>
              <BarChart2 size={16} />
              <span>{course.level}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 'var(--font-size-sm)', color: '#cbd5e1' }}>
              <Clock size={16} />
              <span>{course.duration} Total</span>
            </div>
          </div>

          {/* Skills learned */}
          <div>
            <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#c4b5fd' }}>
              Skills You'll Master:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
              {course.skillsLearned?.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Spatial Visual & Action Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: 'var(--radius-2xl)',
            padding: '1.75rem',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            textAlign: 'center',
          }}
        >
          {/* Interactive Learning Orb */}
          <div style={{ marginBottom: '0.5rem' }}>
            <LearningOrb size={170} color={0x38bdf8} />
          </div>

          <div style={{ width: '100%', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: '0.35rem' }}>
              <span>Your Course Progress</span>
              <span style={{ color: '#38bdf8' }}>{course.progress}%</span>
            </div>
            <ProgressBar progress={course.progress} height={8} color="#38bdf8" />
            <span style={{ fontSize: '11px', color: '#94a3b8', display: 'block', marginTop: '0.35rem' }}>
              {course.completedModules} of {course.totalModules} modules completed
            </span>
          </div>

          <Button
            variant="primary"
            size="lg"
            icon={PlayCircle}
            onClick={onContinue}
            style={{ width: '100%', marginBottom: '0.75rem', background: 'linear-gradient(135deg, var(--primary-500), var(--primary-700))' }}
          >
            {course.progress > 0 ? 'Continue Course' : 'Start Course'}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={BookCheck}
            onClick={() => alert('Course syllabus downloaded for offline study.')}
            style={{ width: '100%', background: 'rgba(255, 255, 255, 0.1)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.2)' }}
          >
            Download Syllabus Notes
          </Button>
        </div>
      </div>
    </div>
  );
}
