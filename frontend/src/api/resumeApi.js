import api from './client';

export const resumeApi = {
  /**
   * Upload resume file (PDF, DOCX) for AI parsing
   * @param {File} file
   */
  async uploadResume(file) {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/resume/upload', formData);
  },

  /**
   * Get parsed resume analysis & skills
   * @param {string|number} resumeId
   */
  async getResumeAnalysis(resumeId) {
    return api.get(`/resume/${resumeId}/analysis`);
  },

  /**
   * Extract skills and suggestions from text or uploaded resume
   * @param {Object} payload - { resumeText?: string, resumeId?: string }
   */
  async extractSkills(payload) {
    return api.post('/resume/extract-skills', payload);
  },
};

export default resumeApi;
