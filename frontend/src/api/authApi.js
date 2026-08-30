import api, { setAuthToken, clearAuthToken } from './client';

export const authApi = {
  /**
   * Login user with credentials
   * @param {Object} credentials - { email, password }
   */
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    if (response?.access_token || response?.token) {
      setAuthToken(response.access_token || response.token);
    }
    return response;
  },

  /**
   * Register new user
   * @param {Object} userData - { name, email, password, role }
   */
  async register(userData) {
    const response = await api.post('/auth/register', userData);
    if (response?.access_token || response?.token) {
      setAuthToken(response.access_token || response.token);
    }
    return response;
  },

  /**
   * Get current authenticated user profile
   */
  async getCurrentUser() {
    return api.get('/auth/me');
  },

  /**
   * Logout user and revoke token
   */
  async logout() {
    try {
      await api.post('/auth/logout');
    } finally {
      clearAuthToken();
    }
  },

  /**
   * Refresh JWT token
   */
  async refreshToken() {
    const response = await api.post('/auth/refresh');
    if (response?.access_token || response?.token) {
      setAuthToken(response.access_token || response.token);
    }
    return response;
  },
};

export default authApi;
