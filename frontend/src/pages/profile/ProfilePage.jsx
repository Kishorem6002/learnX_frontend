import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { OnboardingContext } from '../../context/OnboardingContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileInfo from '../../components/profile/ProfileInfo';
import LearnerSummaryCard from '../../components/profile/LearnerSummaryCard';
import Skeleton from '../../components/common/Skeleton';
import useUserProfile from '../../hooks/useUserProfile';
import useRoadmap from '../../hooks/useRoadmap';
import useProgress from '../../hooks/useProgress';
import { BookOpen, Layers, Award, Map, Clock } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  const { data: onboardingData, generateAISummary } = useContext(OnboardingContext);
  const { profile, skills, certifications, loading: profileLoading } = useUserProfile();
  const { roadmap } = useRoadmap();
  const { progress } = useProgress();

  const skillsCount = skills?.length || onboardingData?.selectedSkills?.length || 8;
  const certsCount = certifications?.length || onboardingData?.certifications?.length || 2;
  const coursesCompleted = progress?.stats?.coursesCompleted ?? 8;
  const completionPercentage = roadmap?.completionPercentage ?? 65;
  const hoursLearned = progress?.stats?.hoursLearned ?? 48.5;

  return (
    <DashboardLayout>
      <div className="profile-page-container animate-fade-in">
        {/* Profile Header & Tabs */}
        <ProfileHeader user={user} profileData={profile?.name ? profile : onboardingData.profile} />

        {/* AI Learner Profile Summary */}
        <LearnerSummaryCard
          summary={onboardingData.aiSummary}
          onRegenerate={() => generateAISummary?.()}
        />

        {/* Learning Overview Stat Cards */}
        {profileLoading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
            <Skeleton variant="card" height="90px" count={5} />
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div className="stat-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', marginBottom: '0.35rem' }}>
                <Layers size={14} />
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Skills</span>
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>{skillsCount}</div>
              <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Active in matrix</span>
            </div>

            <div className="stat-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10b981', marginBottom: '0.35rem' }}>
                <Award size={14} />
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Certs</span>
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>{certsCount}</div>
              <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Verified credentials</span>
            </div>

            <div className="stat-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0ea5e9', marginBottom: '0.35rem' }}>
                <BookOpen size={14} />
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Courses</span>
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>{coursesCompleted}</div>
              <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Enrolled tracks</span>
            </div>

            <div className="stat-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#8b5cf6', marginBottom: '0.35rem' }}>
                <Map size={14} />
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Roadmap</span>
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>{completionPercentage}%</div>
              <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Overall progress</span>
            </div>

            <div className="stat-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#f59e0b', marginBottom: '0.35rem' }}>
                <Clock size={14} />
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Study Time</span>
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>{hoursLearned}h</div>
              <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Hours logged</span>
            </div>
          </div>
        )}

        {/* Academic & Identity Info */}
        <ProfileInfo profile={profile?.name ? profile : onboardingData.profile} education={onboardingData.education} />
      </div>
    </DashboardLayout>
  );
}
