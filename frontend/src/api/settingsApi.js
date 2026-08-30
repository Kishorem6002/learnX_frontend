import api from './client';

export const settingsApi = {
  /**
   * Get user settings and preferences
   */
  async getSettings() {
    return api.get('/settings');
  },

  /**
   * Update user settings and preferences
   * @param {Object} settingsData
   */
  async updateSettings(settingsData) {
    return api.put('/settings', settingsData);
  },

  /**
   * Update notification preferences
   * @param {Object} preferences
   */
  async updateNotifications(preferences) {
    return api.patch('/settings/notifications', preferences);
  },

  /**
   * Change user password
   * @param {Object} passwords - { currentPassword, newPassword }
   */
  async changePassword(passwords) {
    return api.post('/settings/change-password', passwords);
  },
};

export default settingsApi;
