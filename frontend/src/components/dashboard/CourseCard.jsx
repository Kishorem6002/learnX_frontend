import { Link } from 'react-router-dom';
import ProgressBar from '../common/ProgressBar';
import DepthCard from '../../3d/DepthCard';
import { Sparkles, Star, Clock, BarChart2, ArrowRight } from 'lucide-react';

export default function CourseCard({ course }) {
  if (!course) return null;

  return (
    <DepthCard maxTilt={6} scaleOnHover={1.02}>
      <div className="course-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div className="course-card-thumb-wrapper">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="course-card-thumb"
          />
          {course.recommended && (
            <div className="course-rec-pill">
              <Sparkles size={12} /> Recommended
            </div>
          )}
        </div>

        <div className="course-card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div className="course-card-provider">{course.provider}</div>
          <h3 className="course-card-title">{course.title}</h3>

          <div className="course-card-meta">
            <span className="course-card-meta-item">
              <Star size={13} fill="#f59e0b" stroke="#f59e0b" /> {course.rating}
            </span>
            <span className="course-card-meta-item">
              <BarChart2 size={13} /> {course.level}
            </span>
            <span className="course-card-meta-item">
              <Clock size={13} /> {course.duration}
            </span>
          </div>

          {course.progress > 0 ? (
            <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '0.25rem',
                }}
              >
                <span>Progress</span>
                <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{course.progress}%</span>
              </div>
              <ProgressBar progress={course.progress} height={6} />
              <div style={{ marginTop: '0.875rem' }}>
                <Link
                  to={`/courses/${course.id}`}
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%' }}
                >
                  Continue Course <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
              <Link
                to={`/courses/${course.id}`}
                className="btn btn-outline btn-sm"
                style={{ width: '100%' }}
              >
                Enroll / View Syllabus <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </DepthCard>
  );
}
