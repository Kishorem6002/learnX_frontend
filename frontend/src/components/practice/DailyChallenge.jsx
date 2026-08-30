import { useState } from 'react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import { Flame, Zap, PlayCircle, CheckCircle2, Clock, Sparkles } from 'lucide-react';

export default function DailyChallenge({ challenge }) {
  const [isCompleted, setIsCompleted] = useState(challenge?.completed || false);
  const [completedCount, setCompletedCount] = useState(challenge?.completedCount || 3);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleStartOrSubmit = () => {
    if (isCompleted) return;
    setLoading(true);
    setTimeout(() => {
      setCompletedCount(5);
      setIsCompleted(true);
      setLoading(false);
      setFeedback('🎉 Daily Challenge Completed! +50 XP and 12-Day Streak Maintained!');
      setTimeout(() => setFeedback(''), 4000);
    }, 400);
  };

  return (
    <div
      className="dashboard-card"
      style={{
        background: 'linear-gradient(135deg, #ede9fe 0%, #fdf4ff 100%)',
        border: '1.5px solid var(--primary-300)',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-glow)',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '2rem', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.75rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'var(--color-primary)',
                color: 'white',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 700,
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              <Sparkles size={13} /> Daily Challenge
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: '#fee2e2',
                color: '#b91c1c',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 700,
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              <Flame size={13} fill="#ef4444" /> Daily Streak: {challenge?.streakDays || 12} Days
            </div>
          </div>

          <h2 style={{ fontSize: 'var(--font-size-xl)', color: 'var(--color-text-primary)', marginBottom: '0.35rem' }}>
            {challenge?.title || 'Daily Practice Challenge'}
          </h2>

          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
            {challenge?.description || 'Sharpen your core coding concepts and problem solving speed with tailored questions.'}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--xp-gold)', fontWeight: 700 }}>
              <Zap size={14} fill="currentColor" /> +{challenge?.xpReward || 50} XP Bonus
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={14} /> ~{challenge?.estimatedMinutes || 15} mins
            </span>
          </div>

          {feedback && (
            <div style={{ marginTop: '0.75rem', fontSize: 'var(--font-size-xs)', color: '#059669', fontWeight: 700 }} className="animate-fade-in">
              {feedback}
            </div>
          )}
        </div>

        {/* Action / Progress Box */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            padding: '1.5rem',
            border: '1px solid var(--color-border)',
            textAlign: 'center',
          }}
        >
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: '0.35rem' }}>
              <span>Challenge Progress</span>
              <span style={{ color: isCompleted ? '#10b981' : 'var(--color-primary)' }}>
                {completedCount} / {challenge?.problemCount || 5} Solved
              </span>
            </div>
            <ProgressBar progress={(completedCount / (challenge?.problemCount || 5)) * 100} height={8} />
          </div>

          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            size="lg"
            icon={isCompleted ? CheckCircle2 : PlayCircle}
            onClick={handleStartOrSubmit}
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? 'Submitting Code...' : isCompleted ? 'Completed Today ✓' : 'Start Challenge (Problem 4)'}
          </Button>
        </div>
      </div>
    </div>
  );
}
