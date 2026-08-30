import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import DailyChallenge from '../../components/practice/DailyChallenge';
import PracticeCategoryCard from '../../components/practice/PracticeCategoryCard';
import PracticeStats from '../../components/practice/PracticeStats';
import Skeleton from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import usePractice from '../../hooks/usePractice';
import { Code2, CheckCircle2 } from 'lucide-react';

export default function Practice() {
  const [toastMessage, setToastMessage] = useState('');
  const { problems, dailyChallenge, stats, loading, error, refetch, submitSolution } = usePractice();

  const handleCategorySelect = (cat) => {
    setToastMessage(`Opening ${cat.title || cat.name} problem set...`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleChallengeSubmit = async (code) => {
    if (dailyChallenge?.id) {
      const res = await submitSolution(dailyChallenge.id, code);
      if (res.success) {
        setToastMessage('Challenge solution submitted successfully! +50 XP awarded.');
      } else {
        setToastMessage(res.error || 'Submission failed.');
      }
      setTimeout(() => setToastMessage(''), 3500);
    }
  };

  const categories = Array.isArray(problems) && problems.length > 0
    ? problems
    : [
        {
          id: 'frontend',
          title: 'Frontend & React',
          description: 'Component architecture, custom hooks, virtual DOM, and performance.',
          solved: 18,
          total: 25,
          color: 'var(--color-primary)',
        },
        {
          id: 'backend',
          title: 'Backend & FastAPI',
          description: 'RESTful API routing, dependency injection, Pydantic, and async SQL.',
          solved: 12,
          total: 20,
          color: '#06b6d4',
        },
        {
          id: 'algorithms',
          title: 'Data Structures & Algorithms',
          description: 'Trees, graphs, dynamic programming, and complexity optimization.',
          solved: 34,
          total: 50,
          color: '#10b981',
        },
        {
          id: 'system-design',
          title: 'Full-Stack System Design',
          description: 'Caching, microservices, database sharding, and API gateways.',
          solved: 6,
          total: 15,
          color: '#f59e0b',
        },
      ];

  return (
    <DashboardLayout>
      <div className="practice-page-container animate-fade-in">
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Code2 size={24} style={{ color: 'var(--color-primary)' }} />
            <h1 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)' }}>
              Practice
            </h1>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Strengthen your skills with bite-sized challenges and automated test suites.
          </p>
        </div>

        {/* Dynamic In-App Feedback */}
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

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Skeleton variant="card" height="300px" />
            <Skeleton variant="card" height="120px" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              <Skeleton variant="card" height="180px" count={4} />
            </div>
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load practice environment"
            message={error}
            onRetry={refetch}
          />
        ) : (
          <>
            {/* Daily Challenge Card */}
            <DailyChallenge
              challenge={dailyChallenge || {
                id: 'dc-1',
                title: 'Two Sum Problem',
                difficulty: 'Medium',
                category: 'Algorithms',
                xp: 50,
                description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
                initialCode: 'function twoSum(nums, target) {\n  // Write your solution here\n}',
              }}
              onSubmit={handleChallengeSubmit}
            />

            {/* Practice Performance Metrics */}
            <PracticeStats stats={stats || {
              problemsSolved: 70,
              successRate: '88%',
              practiceStreak: 9,
              totalTimeMinutes: 450,
            }} />

            {/* Practice Categories Grid */}
            <div>
              <div style={{ marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-primary)' }}>
                  Practice by Domain
                </h2>
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  Select a domain to practice targeted problem sets aligned with your curriculum.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '1.25rem',
                }}
              >
                {categories.map((cat) => (
                  <PracticeCategoryCard
                    key={cat.id}
                    category={cat}
                    onSelect={handleCategorySelect}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
