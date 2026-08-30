import api from './client';

export const roadmapApi = {
  /**
   * Get current personalized roadmap
   */
  async getRoadmap() {
    return api.get('/roadmap');
  },

  /**
   * Generate/Regenerate roadmap based on target role and skills
   * @param {Object} preferences - { targetRole, currentLevel, weeklyHours }
   */
  async generateRoadmap(preferences) {
    return api.post('/roadmap/generate', preferences);
  },

  /**
   * Update roadmap node status (e.g. 'completed', 'in_progress', 'locked')
   * @param {string|number} nodeId
   * @param {Object} payload - { status, score }
   */
  async updateNodeStatus(nodeId, payload) {
    return api.patch(`/roadmap/nodes/${nodeId}`, payload);
  },

  /**
   * Get skill gap analysis
   */
  async getSkillGap() {
    return api.get('/roadmap/skill-gap');
  },
};

export default roadmapApi;
