import api from './client';

export const progressApi = {
  /**
   * Get comprehensive progress statistics and metrics
   */
  async getOverview() {
    return api.get('/progress/overview');
  },

  /**
   * Get daily/weekly activity chart logs
   * @param {string} timeframe - '7d' | '30d' | '90d' | '1y'
   */
  async getActivityLogs(timeframe = '7d') {
    return api.get('/progress/activity', { params: { timeframe } });
  },

  /**
   * Get skill progress breakdown
   */
  async getSkillProgress() {
    return api.get('/progress/skills');
  },

  /**
   * Log learning session/study time
   * @param {Object} sessionData - { minutes: number, subject: string, notes?: string }
   */
  async logSession(sessionData) {
    return api.post('/progress/sessions', sessionData);
  },
};

export default progressApi;
