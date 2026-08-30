import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loader from '../components/common/Loader';

// Auth Pages (Lazy)
const Login = lazy(() => import('../pages/auth/Login'));
const Signup = lazy(() => import('../pages/auth/Signup'));

// Onboarding Pages (Lazy)
const Welcome = lazy(() => import('../pages/onboarding/Welcome'));
const Profile = lazy(() => import('../pages/onboarding/Profile'));
const Education = lazy(() => import('../pages/onboarding/Education'));
const Resume = lazy(() => import('../pages/onboarding/Resume'));
const Certifications = lazy(() => import('../pages/onboarding/Certifications'));
const Skills = lazy(() => import('../pages/onboarding/Skills'));
const Goal = lazy(() => import('../pages/onboarding/Goal'));
const AISummary = lazy(() => import('../pages/onboarding/AISummary'));

// Phase 2 Learning & Dashboard Pages (Lazy)
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const Roadmap = lazy(() => import('../pages/learning/Roadmap'));
const Courses = lazy(() => import('../pages/learning/Courses'));
const CourseDetails = lazy(() => import('../pages/learning/CourseDetails'));
const Progress = lazy(() => import('../pages/learning/Progress'));

// Phase 3 Gamification, Practice, Profile & Settings Pages (Lazy)
const Practice = lazy(() => import('../pages/practice/Practice'));
const Achievements = lazy(() => import('../pages/gamification/Achievements'));
const Leaderboard = lazy(() => import('../pages/gamification/Leaderboard'));
const Rewards = lazy(() => import('../pages/gamification/Rewards'));

const ProfilePage = lazy(() => import('../pages/profile/ProfilePage'));
const ResumePage = lazy(() => import('../pages/profile/ResumePage'));
const CertificationsPage = lazy(() => import('../pages/profile/CertificationsPage'));
const SkillsPage = lazy(() => import('../pages/profile/SkillsPage'));
const Settings = lazy(() => import('../pages/settings/Settings'));

// Route Guards
import ProtectedRoute from './ProtectedRoute';
import OnboardingRoute from './OnboardingRoute';

function PageLoader() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        width: '100vw',
        backgroundColor: 'var(--color-bg)',
        gap: '1rem',
      }}
    >
      <Loader size={44} />
      <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-muted)' }}>
        Loading experience...
      </span>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Root redirect */}
        <Route path="/" element={<Navigate to="/auth/login" replace />} />

        {/* Authentication */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<Signup />} />

        {/* 8-Step Onboarding Flow */}
        <Route
          path="/onboarding/welcome"
          element={
            <OnboardingRoute>
              <Welcome />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/profile"
          element={
            <OnboardingRoute>
              <Profile />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/education"
          element={
            <OnboardingRoute>
              <Education />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/resume"
          element={
            <OnboardingRoute>
              <Resume />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/certifications"
          element={
            <OnboardingRoute>
              <Certifications />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/skills"
          element={
            <OnboardingRoute>
              <Skills />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/goal"
          element={
            <OnboardingRoute>
              <Goal />
            </OnboardingRoute>
          }
        />
        <Route
          path="/onboarding/summary"
          element={
            <OnboardingRoute>
              <AISummary />
            </OnboardingRoute>
          }
        />

        {/* Phase 2 Core Learning & Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/roadmap"
          element={
            <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses/:id"
          element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <Progress />
            </ProtectedRoute>
          }
        />

        {/* Phase 3 Gamification, Practice & Rewards */}
        <Route
          path="/practice"
          element={
            <ProtectedRoute>
              <Practice />
            </ProtectedRoute>
          }
        />
        <Route
          path="/achievements"
          element={
            <ProtectedRoute>
              <Achievements />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute>
              <Leaderboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rewards"
          element={
            <ProtectedRoute>
              <Rewards />
            </ProtectedRoute>
          }
        />

        {/* Phase 3 Profile Sub-Pages */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/resume"
          element={
            <ProtectedRoute>
              <ResumePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/certifications"
          element={
            <ProtectedRoute>
              <CertificationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/skills"
          element={
            <ProtectedRoute>
              <SkillsPage />
            </ProtectedRoute>
          }
        />

        {/* Phase 3 Settings */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </Suspense>
  );
}
