import api from './client';

export const gamificationApi = {
  /**
   * Get all achievements with unlocked status
   * @param {string} category - optional category filter
   */
  async getAchievements(category) {
    return api.get('/gamification/achievements', { params: { category } });
  },

  /**
   * Get leaderboard rankings
   * @param {string} timeframe - 'weekly' | 'monthly' | 'all-time'
   * @param {number} limit
   */
  async getLeaderboard(timeframe = 'weekly', limit = 50) {
    return api.get('/gamification/leaderboard', { params: { timeframe, limit } });
  },

  /**
   * Get available reward tiers and claimed rewards
   */
  async getRewards() {
    return api.get('/gamification/rewards');
  },

  /**
   * Claim an unlocked reward
   * @param {string|number} rewardId
   */
  async claimReward(rewardId) {
    return api.post(`/gamification/rewards/${rewardId}/claim`);
  },
};

export default gamificationApi;
