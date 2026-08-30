import api from './client';

export const practiceApi = {
  /**
   * Get practice categories and problem lists
   * @param {Object} params - { category, difficulty, search }
   */
  async getProblems(params = {}) {
    return api.get('/practice/problems', { params });
  },

  /**
   * Get daily challenge details
   */
  async getDailyChallenge() {
    return api.get('/practice/daily-challenge');
  },

  /**
   * Submit solution for a challenge / practice problem
   * @param {string|number} problemId
   * @param {Object} solution - { code: string, language: string }
   */
  async submitSolution(problemId, solution) {
    return api.post(`/practice/problems/${problemId}/submit`, solution);
  },

  /**
   * Get user practice stats
   */
  async getPracticeStats() {
    return api.get('/practice/stats');
  },
};

export default practiceApi;
