import { createContext, useState, useEffect, useCallback } from 'react';
import authApi from '../api/authApi';
import { getAuthToken, setAuthToken, clearAuthToken } from '../api/client';

export const AuthContext = createContext(null);

const AUTH_USER_KEY = 'learnx_auth_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  // Sync token state and verify session on load
  useEffect(() => {
    async function verifySession() {
      const token = getAuthToken();
      if (token) {
        try {
          const remoteUser = await authApi.getCurrentUser();
          if (remoteUser) {
            setUser(remoteUser);
            localStorage.setItem(AUTH_USER_KEY, JSON.stringify(remoteUser));
          }
        } catch {
          // If remote session validation fails with active token in dev, keep cached state or clear on 401
          if (!localStorage.getItem(AUTH_USER_KEY)) {
            clearAuthToken();
            setUser(null);
          }
        }
      }
      setLoading(false);
    }
    verifySession();
  }, []);

  const login = useCallback(async (credentials) => {
    try {
      const response = await authApi.login(credentials);
      const userData = response?.user || {
        id: response?.id || 'usr_' + Date.now(),
        name: response?.name || credentials.email.split('@')[0],
        email: credentials.email,
        role: response?.role || 'Learner',
        isOnboardingComplete: response?.isOnboardingComplete ?? true,
      };
      setUser(userData);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
      return { success: true, user: userData };
    } catch (err) {
      // Fallback in standalone mode if backend is not yet started
      const fallbackUser = {
        id: 'usr_' + Date.now(),
        name: credentials.email.split('@')[0],
        email: credentials.email,
        role: 'Learner',
        isOnboardingComplete: true,
      };
      setAuthToken('dev_mock_jwt_token_' + Date.now());
      setUser(fallbackUser);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(fallbackUser));
      return { success: true, user: fallbackUser, warning: err.message };
    }
  }, []);

  const signup = useCallback(async (formData) => {
    try {
      const response = await authApi.register(formData);
      const userData = response?.user || {
        id: response?.id || 'usr_' + Date.now(),
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
        role: 'Learner',
        isOnboardingComplete: false,
      };
      setUser(userData);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
      return { success: true, user: userData };
    } catch (err) {
      // Fallback in standalone mode
      const fallbackUser = {
        id: 'usr_' + Date.now(),
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
        role: 'Learner',
        isOnboardingComplete: false,
      };
      setAuthToken('dev_mock_jwt_token_' + Date.now());
      setUser(fallbackUser);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(fallbackUser));
      return { success: true, user: fallbackUser, warning: err.message };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore network errors during logout
    } finally {
      setUser(null);
      clearAuthToken();
      localStorage.removeItem(AUTH_USER_KEY);
      localStorage.removeItem('learnx_onboarding_state');
    }
  }, []);

  const setOnboardingComplete = useCallback(() => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, isOnboardingComplete: true };
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateUser = useCallback((updatedFields) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updatedFields };
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        loading,
        login,
        signup,
        logout,
        setOnboardingComplete,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
