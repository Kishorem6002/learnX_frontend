import { useCallback } from 'react';
import courseApi from '../api/courseApi';
import useAsync from './useAsync';

export function useCourseDetails(courseId) {
  const fetchDetails = useCallback(async () => {
    if (!courseId) return null;
    return courseApi.getCourseById(courseId);
  }, [courseId]);

  const { data, loading, error, isEmpty, refetch, mutate } = useAsync(
    fetchDetails,
    Boolean(courseId),
    [courseId],
    null
  );

  const updateProgress = useCallback(async (lessonId, progressData) => {
    try {
      await courseApi.updateLessonProgress(courseId, lessonId, progressData);
      mutate((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          lessons: prev.lessons?.map((l) =>
            l.id === lessonId ? { ...l, ...progressData } : l
          ),
        };
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [courseId, mutate]);

  return {
    course: data,
    loading,
    error,
    isEmpty,
    refetch,
    updateProgress,
  };
}

export default useCourseDetails;
