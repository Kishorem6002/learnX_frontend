import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { OnboardingContext } from '../../context/OnboardingContext';
import useUserProfile from '../../hooks/useUserProfile';
import useCourses from '../../hooks/useCourses';
import useRoadmap from '../../hooks/useRoadmap';
import useProgress from '../../hooks/useProgress';
import useAchievements from '../../hooks/useAchievements';

import DashboardLayout from '../../layouts/DashboardLayout';
import KnowledgeSphere from '../../3d/KnowledgeSphere';
import ParticleField from '../../3d/ParticleField';
import DepthCard from '../../3d/DepthCard';
import StatCard from '../../components/dashboard/StatCard';
import RoadmapPreview from '../../components/dashboard/RoadmapPreview';
import CourseCard from '../../components/dashboard/CourseCard';
import GoalCard from '../../components/dashboard/GoalCard';
import AchievementCard from '../../components/dashboard/AchievementCard';
import ProgressBar from '../../components/common/ProgressBar';
import Skeleton from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';

import { Zap, Flame, BookOpen, Award, ArrowRight, Sparkles, Compass } from 'lucide-react';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const { data: onboardingData } = useContext(OnboardingContext);
  const { stats, loading: profileLoading } = useUserProfile();
  const { courses, loading: coursesLoading } = useCourses();
  const { roadmap, loading: roadmapLoading } = useRoadmap();
  const { progress } = useProgress();
  const { achievements } = useAchievements();

  const learnerName = onboardingData?.profile?.name || user?.name || 'Learner';
  const learnerGoal = onboardingData?.goal || user?.goal || 'Full-Stack AI Developer';
  
  const completionPercentage = roadmap?.completionPercentage ?? stats?.completionPercentage ?? 65;
  const currentMilestone = roadmap?.currentMilestone || {
    title: 'Frontend Architecture & React Mastery',
    stage: 2,
    progress: 72,
  };

  const inProgressCourses = Array.isArray(courses)
    ? courses.filter((c) => c.progress > 0 || c.enrolled)
    : [];

  const upcomingGoals = progress?.upcomingGoals || [
    { id: 1, title: 'Complete React Advanced Patterns', dueDate: 'Tomorrow', completed: false },
    { id: 2, title: 'Solve 3 Algorithm Challenges', dueDate: 'In 3 days', completed: false },
    { id: 3, title: 'Deploy FastAPI Portfolio Backend', dueDate: 'This Weekend', completed: false },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const userXp = stats?.xp ?? user?.xp ?? 2450;
  const userXpTarget = stats?.xpTarget ?? user?.xpTarget ?? 5000;
  const userStreak = stats?.streak ?? user?.streak ?? 7;
  const coursesCompletedCount = stats?.coursesCompleted ?? 4;
  const userRank = stats?.rank ?? user?.rank ?? 12;

  return (
    <DashboardLayout>
      <div className="dashboard-content-wrapper animate-fade-in" style={{ position: 'relative' }}>
        {/* Ambient Spatial Particles */}
        <ParticleField count={80} opacity={0.25} />

        {/* Knowledge Sphere Hero Section */}
        <div
          className="dashboard-hero-card"
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 60%, #1e1035 100%)',
            color: '#ffffff',
            borderRadius: 'var(--radius-3xl)',
            padding: '2.25rem 2.5rem',
            marginBottom: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 20px 45px rgba(124, 58, 237, 0.2)',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Ambient Radial Lighting */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              right: '-80px',
              width: '320px',
              height: '320px',
              background: 'radial-gradient(circle, rgba(124, 58, 237, 0.3) 0%, rgba(0,0,0,0) 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '2rem',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* Left Column: Greeting, Goal & Active Milestone */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(255, 255, 255, 0.12)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '11px',
                  fontWeight: 700,
                  marginBottom: '0.875rem',
                  color: '#c4b5fd',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <Sparkles size={13} /> Personalized Learning Path
              </div>

              <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
                {getGreeting()}, {learnerName} 👋
              </h1>

              <p style={{ fontSize: 'var(--font-size-sm)', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: '520px' }}>
                You're <strong style={{ color: '#38bdf8' }}>{completionPercentage}% closer</strong> to your goal of <strong style={{ color: '#ffffff' }}>{learnerGoal}</strong>.
              </p>

              {/* Current Active Milestone Card */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: '1.125rem 1.35rem',
                  marginBottom: '1.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
                    <span style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#c4b5fd', letterSpacing: '0.05em' }}>
                      Current Milestone (Stage {currentMilestone.stage || 1})
                    </span>
                  </div>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: '#38bdf8' }}>
                    {currentMilestone.progress || 0}%
                  </span>
                </div>

                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem' }}>
                  {currentMilestone.title}
                </h3>

                <ProgressBar progress={currentMilestone.progress || 0} height={6} color="#38bdf8" />
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', flexWrap: 'wrap' }}>
                <Link to="/roadmap" className="btn btn-primary btn-md" style={{ background: 'linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%)', boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)' }}>
                  <Compass size={16} /> Explore Roadmap <ArrowRight size={14} />
                </Link>

                <Link to="/practice" className="btn btn-secondary btn-md" style={{ background: 'rgba(255, 255, 255, 0.12)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
                  <Zap size={16} /> Daily Challenge (+50 XP)
                </Link>
              </div>
            </div>

            {/* Right Column: Knowledge Sphere Viewport */}
            <div style={{ position: 'relative', height: '380px' }}>
              <KnowledgeSphere />
            </div>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="stat-cards-grid" style={{ marginBottom: '2rem' }}>
          {profileLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} variant="card" height="110px" />
            ))
          ) : (
            <>
              <DepthCard maxTilt={4}>
                <StatCard
                  icon={Zap}
                  iconBg="var(--xp-gold-light)"
                  iconColor="#b45309"
                  value={`${userXp.toLocaleString()} XP`}
                  label={`Goal: ${userXpTarget.toLocaleString()} XP`}
                  trend="+350 this week"
                  trendPositive={true}
                />
              </DepthCard>

              <DepthCard maxTilt={4}>
                <StatCard
                  icon={Flame}
                  iconBg="#fee2e2"
                  iconColor="#ef4444"
                  value={`${userStreak} Days 🔥`}
                  label="Daily Streak"
                  trend="Active streak"
                  trendPositive={true}
                />
              </DepthCard>

              <DepthCard maxTilt={4}>
                <StatCard
                  icon={BookOpen}
                  iconBg="var(--primary-100)"
                  iconColor="var(--primary-700)"
                  value={`${coursesCompletedCount} Courses`}
                  label="Enrolled Courses"
                  trend="+2 this month"
                  trendPositive={true}
                />
              </DepthCard>

              <DepthCard maxTilt={4}>
                <StatCard
                  icon={Award}
                  iconBg="#e0f2fe"
                  iconColor="#0369a1"
                  value={`#${userRank}`}
                  label="Leaderboard Rank"
                  trend="Top tier"
                  trendPositive={true}
                />
              </DepthCard>
            </>
          )}
        </div>

        {/* Learning Roadmap Sequence Preview */}
        {roadmapLoading ? (
          <Skeleton variant="card" height="220px" style={{ marginBottom: '2rem' }} />
        ) : (
          <RoadmapPreview roadmap={roadmap || { nodes: [] }} />
        )}

        {/* Main Content Grid: Continue Learning vs Goals/Achievements */}
        <div className="dashboard-sections-grid">
          {/* Left Column: Continue Learning Cards */}
          <div>
            <div className="dashboard-card">
              <div className="dashboard-card-header">
                <div className="dashboard-card-title">
                  <BookOpen size={18} style={{ color: 'var(--color-primary)' }} />
                  <span>Continue Learning</span>
                </div>
                <Link
                  to="/courses"
                  style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                >
                  All Courses <ArrowRight size={14} />
                </Link>
              </div>

              {coursesLoading ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                  <Skeleton variant="card" height="200px" count={2} />
                </div>
              ) : inProgressCourses.length > 0 ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '1.25rem',
                  }}
                >
                  {inProgressCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No active courses"
                  description="Explore our curated catalog to start learning."
                  actionText="Browse Courses"
                  onAction={() => window.location.assign('/courses')}
                />
              )}
            </div>
          </div>

          {/* Right Column: Upcoming Goals & Achievements */}
          <div>
            <GoalCard goals={upcomingGoals} />
            <AchievementCard achievements={achievements || []} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
