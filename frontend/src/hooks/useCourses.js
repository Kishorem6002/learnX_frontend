import { useCallback, useState } from 'react';
import courseApi from '../api/courseApi';
import useAsync from './useAsync';

export function useCourses(initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);

  const fetchCourses = useCallback(async () => {
    return courseApi.getCourses(filters);
  }, [filters]);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(fetchCourses, true, [filters], []);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const enrollCourse = useCallback(async (courseId) => {
    try {
      await courseApi.enrollCourse(courseId);
      mutate((prevCourses) => {
        if (!Array.isArray(prevCourses)) return prevCourses;
        return prevCourses.map((c) =>
          c.id === courseId ? { ...c, enrolled: true, progress: 0 } : c
        );
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [mutate]);

  return {
    courses: data || [],
    loading,
    error,
    isEmpty,
    filters,
    updateFilters,
    refetch,
    enrollCourse,
  };
}

export default useCourses;
