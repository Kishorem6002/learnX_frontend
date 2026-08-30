import { useContext } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { OnboardingContext } from '../context/OnboardingContext';
import useUserProfile from '../hooks/useUserProfile';
import { Search, Bell, Zap, LogOut, Menu } from 'lucide-react';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/roadmap': 'Roadmap',
  '/courses': 'My Courses',
  '/progress': 'Progress',
  '/practice': 'Practice',
  '/achievements': 'Achievements',
  '/leaderboard': 'Leaderboard',
  '/rewards': 'Rewards',
  '/profile': 'Profile',
  '/profile/resume': 'Resume',
  '/profile/certifications': 'Certifications',
  '/profile/skills': 'Skills',
  '/settings': 'Settings',
};

export default function Topbar({ onToggleMobileMenu }) {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);
  const { data } = useContext(OnboardingContext);
  const { stats } = useUserProfile();

  const learnerName = data?.profile?.name || user?.name || 'Learner';
  const userInitials = learnerName ? learnerName.charAt(0).toUpperCase() : 'L';
  const userXp = stats?.xp ?? user?.xp ?? 0;

  let currentTitle = PAGE_TITLES[location.pathname];
  if (!currentTitle && location.pathname.startsWith('/courses/')) {
    currentTitle = 'Course Overview';
  }
  if (!currentTitle) currentTitle = 'LearnX AI';

  return (
    <header className="app-topbar">
      <div className="topbar-left">
        {onToggleMobileMenu && (
          <button
            type="button"
            className="topbar-hamburger-btn"
            onClick={onToggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>
        )}
        <h2 className="topbar-page-title">{currentTitle}</h2>
      </div>

      <div className="topbar-right">
        {/* Search */}
        <div className="topbar-search-box">
          <Search size={15} style={{ color: 'var(--color-text-muted)' }} />
          <input
            type="text"
            placeholder="Search courses, skills, or topics"
            className="topbar-search-input"
            aria-label="Search courses, skills, or topics"
          />
        </div>

        {/* XP Counter Pill */}
        <Link to="/rewards" style={{ textDecoration: 'none' }}>
          <div className="topbar-xp-pill" style={{ cursor: 'pointer' }}>
            <Zap size={13} fill="currentColor" />
            <span>{userXp.toLocaleString()} XP</span>
          </div>
        </Link>

        {/* Notifications */}
        <button
          type="button"
          className="topbar-action-btn"
          title="Notifications"
          aria-label="Notifications"
          onClick={() => {}}
        >
          <Bell size={17} />
          <span className="topbar-notification-dot" />
        </button>

        {/* User Profile Avatar with Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Link to="/profile" style={{ textDecoration: 'none' }} aria-label="Go to user profile">
            <div className="sidebar-avatar" style={{ width: '34px', height: '34px', cursor: 'pointer' }}>
              {userInitials}
            </div>
          </Link>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ padding: '0.25rem 0.5rem', color: 'var(--color-text-muted)' }}
            onClick={() => {
              if (window.confirm('Are you sure you want to sign out?')) {
                logout();
              }
            }}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
