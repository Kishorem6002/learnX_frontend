import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { OnboardingContext } from '../../context/OnboardingContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProgressBar from '../../components/common/ProgressBar';
import Skeleton from '../../components/common/Skeleton';
import useUserProfile from '../../hooks/useUserProfile';
import { Code2, Globe, Database, Cloud, Layers } from 'lucide-react';

export default function SkillsPage() {
  const { user } = useContext(AuthContext);
  const { data: onboardingData } = useContext(OnboardingContext);
  const { loading } = useUserProfile();

  const skillsCatalog = [
    {
      category: 'Programming Languages',
      icon: Code2,
      skills: [
        { name: 'JavaScript ES6+', level: 'Advanced', proficiency: 88, color: '#f59e0b' },
        { name: 'Python 3', level: 'Intermediate', proficiency: 75, color: '#3b82f6' },
        { name: 'TypeScript', level: 'Intermediate', proficiency: 65, color: '#0ea5e9' },
        { name: 'C++', level: 'Beginner', proficiency: 45, color: '#64748b' },
      ],
    },
    {
      category: 'Web & Frontend Architecture',
      icon: Globe,
      skills: [
        { name: 'React 19 & Hooks', level: 'Intermediate', proficiency: 72, color: '#6366f1' },
        { name: 'HTML5 & Responsive CSS', level: 'Advanced', proficiency: 92, color: '#10b981' },
        { name: 'Tailwind CSS', level: 'Advanced', proficiency: 85, color: '#06b6d4' },
        { name: 'Next.js App Router', level: 'Beginner', proficiency: 40, color: '#8b5cf6' },
      ],
    },
    {
      category: 'Backend & Databases',
      icon: Database,
      skills: [
        { name: 'Node.js & Express APIs', level: 'Intermediate', proficiency: 54, color: '#10b981' },
        { name: 'PostgreSQL & SQL Queries', level: 'Intermediate', proficiency: 48, color: '#0ea5e9' },
        { name: 'MongoDB & NoSQL', level: 'Intermediate', proficiency: 50, color: '#10b981' },
        { name: 'Redis Caching', level: 'Beginner', proficiency: 25, color: '#ef4444' },
      ],
    },
    {
      category: 'Computer Science Core & Cloud',
      icon: Cloud,
      skills: [
        { name: 'Data Structures & Algorithms', level: 'Intermediate', proficiency: 62, color: '#8b5cf6' },
        { name: 'Git & GitHub Collaboration', level: 'Advanced', proficiency: 85, color: '#f59e0b' },
        { name: 'Docker Containers', level: 'Beginner', proficiency: 30, color: '#ec4899' },
        { name: 'CI/CD & AWS Deployment', level: 'Beginner', proficiency: 22, color: '#64748b' },
      ],
    },
  ];

  return (
    <DashboardLayout>
      <div className="skills-profile-container animate-fade-in">
        {/* Profile Header & Tabs */}
        <ProfileHeader user={user} profileData={onboardingData.profile} />

        {/* Skills Matrix Intro */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.25rem' }}>
            <Layers size={20} style={{ color: 'var(--color-primary)' }} />
            <h2 style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-primary)' }}>
              Skill Proficiency & Competency Matrix
            </h2>
          </div>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            Track your verified capabilities across languages, frameworks, databases, and system tools.
          </p>
        </div>

        {/* Categorized Skills Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <Skeleton variant="card" height="240px" count={4} />
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {skillsCatalog.map((group) => {
              const Icon = group.icon;

              return (
                <div key={group.category} className="dashboard-card" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--primary-50)',
                        color: 'var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                      {group.category}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        style={{
                          padding: '0.875rem 1rem',
                          background: 'var(--color-bg)',
                          borderRadius: 'var(--radius-lg)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                          <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                            {skill.name}
                          </span>

                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 700,
                              padding: '0.15rem 0.45rem',
                              borderRadius: 'var(--radius-full)',
                              background:
                                skill.level === 'Advanced'
                                  ? '#ecfdf5'
                                  : skill.level === 'Intermediate'
                                  ? 'var(--primary-50)'
                                  : 'var(--color-surface-hover)',
                              color:
                                skill.level === 'Advanced'
                                  ? '#047857'
                                  : skill.level === 'Intermediate'
                                  ? 'var(--primary-700)'
                                  : 'var(--color-text-muted)',
                            }}
                          >
                            {skill.level} ({skill.proficiency}%)
                          </span>
                        </div>

                        <ProgressBar progress={skill.proficiency} color={skill.color} height={5} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
