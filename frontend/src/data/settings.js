export const defaultSettingsData = {
  profile: {
    name: 'Kishore M',
    email: 'kishore@example.com',
    bio: 'Aspiring Full Stack Engineer passionate about React, Node.js, and Cloud architectures.',
    publicProfile: true,
  },
  appearance: {
    theme: 'light', // light, dark, system
    reducedMotion: false,
    compactMode: false,
  },
  notifications: {
    learningReminders: true,
    dailyChallenges: true,
    achievementAlerts: true,
    courseUpdates: false,
    weeklyProgressSummary: true,
  },
  learningPreferences: {
    dailyGoalMinutes: 45,
    preferredDifficulty: 'Intermediate',
    preferredFormat: 'Hands-on Projects & Code Labs',
    codeLanguage: 'JavaScript',
  },
  privacy: {
    showOnLeaderboard: true,
    shareCertificates: true,
    allowAnalytics: true,
  },
};
