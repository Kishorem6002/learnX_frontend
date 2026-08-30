import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { OnboardingContext } from '../../context/OnboardingContext';
import { ThemeContext } from '../../context/ThemeContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import SettingsSection from '../../components/settings/SettingsSection';
import ToggleSetting from '../../components/settings/ToggleSetting';
import ThemeSelector from '../../components/settings/ThemeSelector';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import useSettings from '../../hooks/useSettings';
import {
  User,
  Palette,
  Sliders,
  Bell,
  Shield,
  Eye,
  Key,
  Save,
  CheckCircle2,
  AlertTriangle,
  Clock,
  BookOpen,
  SunMedium,
  Trash2,
} from 'lucide-react';

export default function Settings() {
  const { user, logout, updateUser } = useContext(AuthContext);
  const { data, updateProfile } = useContext(OnboardingContext);
  const {
    highContrast,
    setHighContrast,
    textSize,
    setTextSize,
    reducedMotion,
    setReducedMotion,
  } = useContext(ThemeContext);

  const { settings, updateSettings, changePassword } = useSettings();

  const [activeTab, setActiveTab] = useState('account');

  // Account State
  const [profileForm, setProfileForm] = useState({
    name: user?.name || data?.profile?.name || 'Learner',
    email: user?.email || 'learner@learnx.ai',
    goal: user?.goal || data?.goal || 'Full Stack Developer',
  });

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Learning Preferences State
  const [learningPrefs, setLearningPrefs] = useState({
    dailyGoal: settings?.learningPreferences?.dailyGoal || '1 hour',
    preference: settings?.learningPreferences?.preference || 'Adaptive',
    learningTime: settings?.learningPreferences?.learningTime || 'Evening',
  });

  // Notifications State
  const [notifications, setNotifications] = useState({
    learningReminders: settings?.notifications?.learningReminders ?? true,
    dailyChallenge: settings?.notifications?.dailyChallenge ?? true,
    achievementNotifications: settings?.notifications?.achievementNotifications ?? true,
    weeklyProgressSummary: settings?.notifications?.weeklyProgressSummary ?? true,
  });

  // Privacy State
  const [privacy, setPrivacy] = useState({
    profileVisibility: settings?.privacy?.profileVisibility || 'Public',
    leaderboardVisibility: settings?.privacy?.leaderboardVisibility || 'Show my profile',
  });

  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    updateProfile({ name: profileForm.name, goal: profileForm.goal });
    if (updateUser) {
      updateUser({ name: profileForm.name, goal: profileForm.goal });
    }
    await updateSettings({
      profile: profileForm,
      learningPreferences: learningPrefs,
      notifications,
      privacy,
    });
    showToast('✓ Profile updated successfully');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      showToast('⚠️ Current password is required');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      showToast('⚠️ Password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('⚠️ Passwords do not match');
      return;
    }
    const res = await changePassword({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
    });
    if (res.success) {
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsChangingPassword(false);
      showToast('✓ Password updated securely');
    } else {
      showToast(res.error || 'Failed to update password');
    }
  };

  const handleDeleteAccount = () => {
    if (
      window.confirm(
        '⚠️ Are you sure you want to delete your account? All progress, badges, and certificates will be permanently removed.'
      )
    ) {
      localStorage.clear();
      logout();
    }
  };

  const navItems = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'learning', label: 'Learning Preferences', icon: Sliders },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'accessibility', label: 'Accessibility', icon: Eye },
  ];

  return (
    <DashboardLayout>
      <div className="settings-page-wrapper animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '0.25rem' }}>
            Settings
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Manage your account, appearance, and learning preferences.
          </p>
        </div>

        {/* Dynamic Toast Feedback Pill */}
        {toastMessage && (
          <div
            style={{
              position: 'fixed',
              bottom: '24px',
              right: '24px',
              zIndex: 9999,
              background: '#0f172a',
              color: '#ffffff',
              border: '1px solid var(--primary-400)',
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-xl)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 700,
              boxShadow: 'var(--shadow-xl)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
            className="animate-scale-in"
          >
            <CheckCircle2 size={16} style={{ color: '#34d399' }} /> {toastMessage}
          </div>
        )}

        {/* Split Settings Layout */}
        <div className="settings-split-wrapper">
          {/* Left Settings Navigation */}
          <nav className="settings-nav-sidebar" aria-label="Settings categories">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`settings-nav-button ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Content Area */}
          <div className="settings-content-area">
            {/* 1. ACCOUNT */}
            {activeTab === 'account' && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <SettingsSection
                  icon={User}
                  title="Profile Information"
                  description="Review and update your name and primary learning goal."
                >
                  <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                      <Input
                        label="Name"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        required
                      />

                      <Input
                        label="Email"
                        type="email"
                        value={profileForm.email}
                        disabled={true}
                        helperText="Primary email tied to your LearnX account"
                      />
                    </div>

                    <div>
                      <label className="input-label" style={{ marginBottom: '0.35rem', display: 'block' }}>
                        Primary Learning Goal
                      </label>
                      <textarea
                        rows={2}
                        className="textarea-field"
                        value={profileForm.goal}
                        onChange={(e) => setProfileForm({ ...profileForm, goal: e.target.value })}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Button type="submit" variant="primary" size="sm" icon={Save}>
                        Save Changes
                      </Button>
                    </div>
                  </form>
                </SettingsSection>

                {/* Change Password */}
                <SettingsSection
                  icon={Key}
                  title="Password"
                  description="Update your account password."
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <h4 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        Change Password
                      </h4>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                        Ensure your account uses a secure password.
                      </span>
                    </div>

                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Key}
                      onClick={() => setIsChangingPassword(!isChangingPassword)}
                    >
                      {isChangingPassword ? 'Cancel' : 'Change Password'}
                    </Button>
                  </div>

                  {isChangingPassword && (
                    <form onSubmit={handleChangePassword} style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                        <Input
                          label="Current Password"
                          type="password"
                          placeholder="••••••••"
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                          required
                        />
                        <Input
                          label="New Password"
                          type="password"
                          placeholder="••••••••"
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                          required
                        />
                        <Input
                          label="Confirm Password"
                          type="password"
                          placeholder="••••••••"
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                          required
                        />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Button type="submit" variant="primary" size="sm">
                          Save Password
                        </Button>
                      </div>
                    </form>
                  )}
                </SettingsSection>
              </div>
            )}

            {/* 2. APPEARANCE */}
            {activeTab === 'appearance' && (
              <div className="animate-fade-in">
                <SettingsSection
                  icon={Palette}
                  title="Appearance"
                  description="Choose your color theme and motion preference."
                >
                  <ThemeSelector
                    animationMode={reducedMotion ? 'reduced' : 'standard'}
                    onAnimationChange={(val) => {
                      setReducedMotion(val === 'reduced');
                      showToast(`✓ Motion set to ${val}`);
                    }}
                  />
                </SettingsSection>
              </div>
            )}

            {/* 3. LEARNING PREFERENCES */}
            {activeTab === 'learning' && (
              <div className="animate-fade-in">
                <SettingsSection
                  icon={Sliders}
                  title="Learning Preferences"
                  description="Customize your daily target, learning format, and optimal study time."
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                    {/* Daily learning goal */}
                    <div>
                      <label className="input-label" style={{ marginBottom: '0.625rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Clock size={14} /> Daily Learning Goal
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '0.75rem' }}>
                        {['30 min', '1 hour', '2 hours', '3+ hours'].map((goal) => {
                          const isSelected = learningPrefs.dailyGoal === goal;
                          return (
                            <button
                              key={goal}
                              type="button"
                              onClick={() => {
                                setLearningPrefs({ ...learningPrefs, dailyGoal: goal });
                                showToast(`✓ Daily goal: ${goal}`);
                              }}
                              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ width: '100%' }}
                            >
                              {goal}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Learning preference */}
                    <div>
                      <label className="input-label" style={{ marginBottom: '0.625rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <BookOpen size={14} /> Learning Preference
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '0.5rem' }}>
                        {['Adaptive', 'Video', 'Reading', 'Practice', 'Mixed'].map((style) => {
                          const isSelected = learningPrefs.preference === style;
                          return (
                            <button
                              key={style}
                              type="button"
                              onClick={() => {
                                setLearningPrefs({ ...learningPrefs, preference: style });
                                showToast(`✓ Learning preference: ${style}`);
                              }}
                              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ width: '100%', fontSize: '11px' }}
                            >
                              {style}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preferred learning time */}
                    <div>
                      <label className="input-label" style={{ marginBottom: '0.625rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <SunMedium size={14} /> Preferred Learning Time
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '0.75rem' }}>
                        {['Morning', 'Afternoon', 'Evening', 'Night'].map((time) => {
                          const isSelected = learningPrefs.learningTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => {
                                setLearningPrefs({ ...learningPrefs, learningTime: time });
                                showToast(`✓ Learning time: ${time}`);
                              }}
                              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ width: '100%' }}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SettingsSection>
              </div>
            )}

            {/* 4. NOTIFICATIONS */}
            {activeTab === 'notifications' && (
              <div className="animate-fade-in">
                <SettingsSection
                  icon={Bell}
                  title="Notifications"
                  description="Choose which notifications and study digests you receive."
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <ToggleSetting
                      label="Learning Reminders"
                      description="Receive daily reminders to maintain your study habit."
                      checked={notifications.learningReminders}
                      onChange={(val) => {
                        setNotifications({ ...notifications, learningReminders: val });
                        showToast(`✓ Learning reminders ${val ? 'enabled' : 'disabled'}`);
                      }}
                    />

                    <ToggleSetting
                      label="Daily Challenge"
                      description="Get notified when a new daily problem is ready."
                      checked={notifications.dailyChallenge}
                      onChange={(val) => {
                        setNotifications({ ...notifications, dailyChallenge: val });
                        showToast(`✓ Daily challenge alerts ${val ? 'enabled' : 'disabled'}`);
                      }}
                    />

                    <ToggleSetting
                      label="Achievement Notifications"
                      description="Celebrations when unlocking new milestone badges."
                      checked={notifications.achievementNotifications}
                      onChange={(val) => {
                        setNotifications({ ...notifications, achievementNotifications: val });
                        showToast(`✓ Achievement notifications ${val ? 'enabled' : 'disabled'}`);
                      }}
                    />

                    <ToggleSetting
                      label="Weekly Progress Summary"
                      description="Weekly telemetry recap of study hours and velocity."
                      checked={notifications.weeklyProgressSummary}
                      onChange={(val) => {
                        setNotifications({ ...notifications, weeklyProgressSummary: val });
                        showToast(`✓ Weekly summary ${val ? 'enabled' : 'disabled'}`);
                      }}
                    />
                  </div>
                </SettingsSection>
              </div>
            )}

            {/* 5. PRIVACY */}
            {activeTab === 'privacy' && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <SettingsSection
                  icon={Shield}
                  title="Privacy"
                  description="Control your profile visibility and leaderboard presence."
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Profile visibility */}
                    <div>
                      <label className="input-label" style={{ marginBottom: '0.625rem', display: 'block' }}>
                        Profile Visibility
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        {['Private', 'Public'].map((vis) => {
                          const isSelected = privacy.profileVisibility === vis;
                          return (
                            <button
                              key={vis}
                              type="button"
                              onClick={() => {
                                setPrivacy({ ...privacy, profileVisibility: vis });
                                showToast(`✓ Profile visibility: ${vis}`);
                              }}
                              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ width: '100%' }}
                            >
                              {vis}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Leaderboard visibility */}
                    <div>
                      <label className="input-label" style={{ marginBottom: '0.625rem', display: 'block' }}>
                        Leaderboard
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        {['Show my profile', 'Hide my profile'].map((lb) => {
                          const isSelected = privacy.leaderboardVisibility === lb;
                          return (
                            <button
                              key={lb}
                              type="button"
                              onClick={() => {
                                setPrivacy({ ...privacy, leaderboardVisibility: lb });
                                showToast(`✓ Leaderboard: ${lb}`);
                              }}
                              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ width: '100%' }}
                            >
                              {lb}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SettingsSection>
              </div>
            )}

            {/* 6. ACCESSIBILITY & DANGER ZONE */}
            {activeTab === 'accessibility' && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <SettingsSection
                  icon={Eye}
                  title="Accessibility"
                  description="Optimize legibility and display contrast."
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <ToggleSetting
                      label="Reduced Motion (prefers-reduced-motion)"
                      description="Disables perspective and motion effects."
                      checked={reducedMotion}
                      onChange={(val) => {
                        setReducedMotion(val);
                        showToast(`✓ Reduced motion ${val ? 'enabled' : 'disabled'}`);
                      }}
                    />

                    <ToggleSetting
                      label="High Contrast"
                      description="Enhances card borders and text contrast."
                      checked={highContrast}
                      onChange={(val) => {
                        setHighContrast(val);
                        showToast(`✓ High contrast ${val ? 'enabled' : 'disabled'}`);
                      }}
                    />

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                          Text Size
                        </h4>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                          Adjust base typography sizing across the dashboard.
                        </span>
                      </div>

                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {['Standard', 'Larger'].map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => {
                              setTextSize(size);
                              showToast(`✓ Text size set to ${size}`);
                            }}
                            className={`btn btn-sm ${textSize === size ? 'btn-primary' : 'btn-secondary'}`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </SettingsSection>

                {/* DANGER ZONE */}
                <div
                  className="dashboard-card"
                  style={{
                    border: '1.5px solid #fecaca',
                    background: 'var(--color-surface)',
                    padding: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b91c1c', marginBottom: '0.35rem' }}>
                    <AlertTriangle size={18} />
                    <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 800 }}>
                      Danger Zone
                    </h3>
                  </div>

                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: '1.25rem' }}>
                    Irreversible actions for your account.
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--color-border)', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <h4 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: '#991b1b' }}>
                        Delete Account
                      </h4>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                        Permanently delete your account and all associated learning records.
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleDeleteAccount}
                      className="btn btn-sm"
                      style={{
                        background: '#dc2626',
                        color: '#ffffff',
                        border: 'none',
                        boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)',
                      }}
                    >
                      <Trash2 size={14} /> Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
