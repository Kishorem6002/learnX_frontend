import api from './client';

export const userApi = {
  /**
   * Get user profile details
   */
  async getProfile() {
    return api.get('/users/profile');
  },

  /**
   * Update user profile information
   */
  async updateProfile(profileData) {
    return api.put('/users/profile', profileData);
  },

  /**
   * Get user learning and gamification stats
   */
  async getStats() {
    return api.get('/users/stats');
  },

  /**
   * Get user skills list
   */
  async getSkills() {
    return api.get('/users/skills');
  },

  /**
   * Add a new skill
   */
  async addSkill(skill) {
    return api.post('/users/skills', skill);
  },

  /**
   * Delete a skill
   */
  async deleteSkill(skillId) {
    return api.delete(`/users/skills/${skillId}`);
  },

  /**
   * Get user certifications list
   */
  async getCertifications() {
    return api.get('/users/certifications');
  },

  /**
   * Add certification
   */
  async addCertification(cert) {
    return api.post('/users/certifications', cert);
  },

  /**
   * Delete certification
   */
  async deleteCertification(certId) {
    return api.delete(`/users/certifications/${certId}`);
  },
};

export default userApi;
