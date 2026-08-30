import { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { OnboardingContext } from '../context/OnboardingContext';
import useUserProfile from '../hooks/useUserProfile';
import ProgressBar from '../components/common/ProgressBar';
import {
  LayoutDashboard,
  Map,
  BookOpen,
  TrendingUp,
  Code2,
  Trophy,
  Award,
  Gift,
  User,
  Settings,
  Sparkles,
  Zap,
  X,
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useContext(AuthContext);
  const { data } = useContext(OnboardingContext);
  const { stats } = useUserProfile();

  const learnerName = data?.profile?.name || user?.name || 'Learner';
  const userInitials = learnerName ? learnerName.charAt(0).toUpperCase() : 'L';
  const userLevel = stats?.level ?? user?.level ?? 1;
  const levelTitle = stats?.levelTitle || user?.levelTitle || 'Novice';
  const userXp = stats?.xp ?? user?.xp ?? 0;
  const userXpTarget = stats?.xpTarget ?? user?.xpTarget ?? 1000;

  const learnLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/roadmap', label: 'Roadmap', icon: Map },
    { to: '/courses', label: 'My Courses', icon: BookOpen },
    { to: '/progress', label: 'Progress', icon: TrendingUp },
  ];

  const practiceLinks = [
    { to: '/practice', label: 'Practice', icon: Code2 },
    { to: '/achievements', label: 'Achievements', icon: Trophy },
    { to: '/leaderboard', label: 'Leaderboard', icon: Award },
    { to: '/rewards', label: 'Rewards', icon: Gift },
  ];

  const accountLinks = [
    { to: '/profile', label: 'Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <aside className={`app-sidebar ${isOpen ? 'mobile-open' : ''}`}>
      {/* Brand Header */}
      <div className="sidebar-header">
        <Link to="/dashboard" className="sidebar-brand-name" onClick={handleNavClick}>
          <div className="sidebar-brand-logo">
            <Sparkles size={18} />
          </div>
          <span>LearnX <span style={{ color: 'var(--color-primary)' }}>AI</span></span>
        </Link>
        {isOpen && (
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation sidebar"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Main Nav Links */}
      <div className="sidebar-nav-container">
        <div className="sidebar-section-title">Learn</div>
        {learnLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `sidebar-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <div className="sidebar-nav-item-inner">
                <Icon size={18} />
                <span>{item.label}</span>
              </div>
            </NavLink>
          );
        })}

        <div className="sidebar-section-title">Practice</div>
        {practiceLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `sidebar-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <div className="sidebar-nav-item-inner">
                <Icon size={18} />
                <span>{item.label}</span>
              </div>
            </NavLink>
          );
        })}

        <div className="sidebar-divider" />

        <div className="sidebar-section-title">Account</div>
        {accountLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `sidebar-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <div className="sidebar-nav-item-inner">
                <Icon size={18} />
                <span>{item.label}</span>
              </div>
            </NavLink>
          );
        })}
      </div>

      {/* User Status in Footer */}
      <Link to="/rewards" onClick={handleNavClick} style={{ textDecoration: 'none' }}>
        <div className="sidebar-footer-card">
          <div className="sidebar-user-row">
            <div className="sidebar-avatar">
              {userInitials}
            </div>
            <div className="sidebar-user-meta">
              <h4>{learnerName}</h4>
              <span>Level {userLevel} &bull; {levelTitle}</span>
            </div>
          </div>

          <div style={{ marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '0.25rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: 'var(--xp-gold)' }}>
                <Zap size={12} fill="currentColor" /> {userXp.toLocaleString()} XP
              </span>
              <span style={{ color: 'var(--color-text-muted)' }}>{userXpTarget.toLocaleString()} XP</span>
            </div>
            <ProgressBar progress={userXp} max={userXpTarget} height={5} />
          </div>
        </div>
      </Link>
    </aside>
  );
}
