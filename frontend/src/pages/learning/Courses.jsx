import { useState, useMemo } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import CourseFilters from '../../components/courses/CourseFilters';
import CourseCard from '../../components/dashboard/CourseCard';
import Skeleton from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import useCourses from '../../hooks/useCourses';
import { Sparkles, BookOpen } from 'lucide-react';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');

  const { courses, loading, error, refetch } = useCourses();

  const categories = useMemo(() => {
    if (!Array.isArray(courses)) return [];
    return Array.from(new Set(courses.map((c) => c.category).filter(Boolean)));
  }, [courses]);

  const filteredCourses = useMemo(() => {
    if (!Array.isArray(courses)) return [];
    return courses.filter((course) => {
      // Search
      if (
        searchQuery &&
        !course.title?.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !course.skillsLearned?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
      ) {
        return false;
      }

      // Tab
      if (activeTab === 'recommended' && !course.recommended) return false;
      if (activeTab === 'in-progress' && (!course.progress || course.progress === 0 || course.progress === 100)) return false;
      if (activeTab === 'completed' && course.progress !== 100) return false;

      // Category dropdown
      if (selectedCategory !== 'All' && course.category !== selectedCategory) return false;

      // Level dropdown
      if (selectedLevel !== 'All Levels' && course.level !== selectedLevel) return false;

      return true;
    });
  }, [courses, searchQuery, activeTab, selectedCategory, selectedLevel]);

  return (
    <DashboardLayout>
      <div className="courses-page-container">
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <BookOpen size={22} style={{ color: 'var(--color-primary)' }} />
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
              My Courses
            </h1>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Curated courses mapped to your personalized roadmap milestones and skill goals.
          </p>
        </div>

        {/* Filters and Search */}
        <CourseFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
          categories={categories}
        />

        {error && (
          <ErrorState
            title="Unable to load courses"
            message={error}
            onRetry={refetch}
            className="mb-6"
          />
        )}

        {/* Results Counter */}
        {!loading && !error && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-muted)' }}>
              Showing {filteredCourses.length} of {courses?.length || 0} courses
            </span>

            {activeTab === 'recommended' && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '11px', fontWeight: 700, color: '#b45309' }}>
                <Sparkles size={12} /> Filtered by your profile goals
              </span>
            )}
          </div>
        )}

        {/* Courses Grid Layout */}
        {loading ? (
          <div className="courses-grid-layout">
            <Skeleton variant="card" height="260px" count={6} />
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="courses-grid-layout animate-fade-in">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No courses match your criteria"
            description='Try adjusting your search query, or select "All" categories to see full catalog.'
            actionText="Reset Filters"
            onAction={() => {
              setSearchQuery('');
              setActiveTab('all');
              setSelectedCategory('All');
              setSelectedLevel('All Levels');
            }}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
