import api from './client';

export const courseApi = {
  /**
   * Get paginated or filtered courses list
   * @param {Object} params - { search, category, level, page, limit }
   */
  async getCourses(params = {}) {
    return api.get('/courses', { params });
  },

  /**
   * Get single course details by ID
   * @param {string|number} courseId
   */
  async getCourseById(courseId) {
    return api.get(`/courses/${courseId}`);
  },

  /**
   * Enroll the user in a course
   * @param {string|number} courseId
   */
  async enrollCourse(courseId) {
    return api.post(`/courses/${courseId}/enroll`);
  },

  /**
   * Get curriculum details for a course
   * @param {string|number} courseId
   */
  async getCourseCurriculum(courseId) {
    return api.get(`/courses/${courseId}/curriculum`);
  },

  /**
   * Update lesson completion progress
   * @param {string|number} courseId
   * @param {string|number} lessonId
   * @param {Object} progressData - { completed: boolean, timeSpentMinutes: number }
   */
  async updateLessonProgress(courseId, lessonId, progressData) {
    return api.put(`/courses/${courseId}/lessons/${lessonId}/progress`, progressData);
  },
};

export default courseApi;
