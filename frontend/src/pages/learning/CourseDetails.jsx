import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import CourseHero from '../../components/courses/CourseHero';
import CourseCurriculum from '../../components/courses/CourseCurriculum';
import Skeleton from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import EmptyState from '../../components/common/EmptyState';
import useCourseDetails from '../../hooks/useCourseDetails';
import { ArrowLeft } from 'lucide-react';

export default function CourseDetails() {
  const { id } = useParams();
  const { course, loading, error, refetch, updateProgress } = useCourseDetails(id);

  const handleContinue = () => {
    if (course?.curriculum?.[0]?.lessons?.[0]?.id) {
      updateProgress(course.curriculum[0].lessons[0].id, { completed: true });
    }
  };

  return (
    <DashboardLayout>
      <div className="course-details-container animate-fade-in">
        {/* Back Link */}
        <div style={{ marginBottom: '1.25rem' }}>
          <Link
            to="/courses"
            className="btn btn-ghost btn-sm"
            style={{ paddingLeft: 0, color: 'var(--color-text-secondary)' }}
          >
            <ArrowLeft size={16} /> Back to Courses Catalog
          </Link>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Skeleton variant="card" height="300px" />
            <Skeleton variant="card" height="200px" count={3} />
          </div>
        ) : error ? (
          <ErrorState
            title="Course not found"
            message={error}
            onRetry={refetch}
          />
        ) : course ? (
          <>
            {/* Course Hero Banner */}
            <CourseHero course={course} onContinue={handleContinue} />

            {/* Detailed Curriculum Modules Accordion */}
            <CourseCurriculum curriculum={course.curriculum || []} />
          </>
        ) : (
          <EmptyState
            title="Course details unavailable"
            description="The requested course could not be located."
            actionText="Back to Catalog"
            onAction={() => window.location.assign('/courses')}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
