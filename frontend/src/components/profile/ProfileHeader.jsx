import { NavLink, Link } from 'react-router-dom';
import useUserProfile from '../../hooks/useUserProfile';
import { Zap, Flame, UserCheck, Edit3 } from 'lucide-react';

export default function ProfileHeader({ user, profileData }) {
  const { stats } = useUserProfile();

  const learnerName = profileData?.name || user?.name || 'Learner';
  const userInitials = learnerName ? learnerName.charAt(0).toUpperCase() : 'L';
  const email = user?.email || 'learner@learnx.ai';
  const userXp = stats?.xp ?? user?.xp ?? 2450;
  const userStreak = stats?.streak ?? user?.streak ?? 7;
  const userLevel = stats?.level ?? user?.level ?? 1;
  const levelTitle = stats?.levelTitle || user?.levelTitle || 'Novice';

  const subTabs = [
    { to: '/profile', label: 'Overview', exact: true },
    { to: '/profile/skills', label: 'Skills' },
    { to: '/profile/certifications', label: 'Certifications' },
    { to: '/profile/resume', label: 'Resume' },
  ];

  return (
    <div className="dashboard-card" style={{ padding: '2rem 2rem 0 2rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '68px',
              height: '68px',
              borderRadius: 'var(--radius-2xl)',
              background: 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 800,
              boxShadow: '0 8px 16px rgba(124, 58, 237, 0.25)',
              border: '3px solid #ffffff',
            }}
          >
            {userInitials}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
                {learnerName}
              </h1>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  fontSize: '11px',
                  fontWeight: 700,
                  background: '#ecfdf5',
                  color: '#047857',
                  padding: '0.15rem 0.5rem',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                <UserCheck size={12} /> Verified Learner
              </span>
            </div>

            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
              {email} &bull; {profileData?.role || 'Full Stack Engineer In-Training'}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem', fontSize: 'var(--font-size-xs)', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--xp-gold)', fontWeight: 700 }}>
                <Zap size={14} fill="currentColor" /> {userXp.toLocaleString()} XP
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#ef4444', fontWeight: 700 }}>
                <Flame size={14} fill="#ef4444" /> {userStreak} Day Streak
              </span>
              <span style={{ color: 'var(--primary-700)', fontWeight: 700 }}>
                Level {userLevel} &bull; {levelTitle}
              </span>
            </div>
          </div>
        </div>

        <div>
          <Link to="/settings" className="btn btn-secondary btn-sm">
            <Edit3 size={14} /> Edit Profile
          </Link>
        </div>
      </div>

      {/* Sub navigation tabs */}
      <div style={{ display: 'flex', gap: '1.5rem', borderTop: '1px solid var(--color-border)', overflowX: 'auto' }}>
        {subTabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.exact}
            style={({ isActive }) => ({
              padding: '0.875rem 0.25rem',
              fontSize: 'var(--font-size-xs)',
              fontWeight: isActive ? 800 : 600,
              color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              borderBottom: isActive ? '2px solid var(--color-primary)' : '2px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
            })}
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
