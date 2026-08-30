import { Sparkles, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WelcomeHeader({ name = 'Learner', goal = 'Full Stack Developer', progress = 42 }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="welcome-banner animate-fade-in">
      <div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'rgba(255, 255, 255, 0.15)',
            padding: '0.25rem 0.75rem',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 700,
            marginBottom: '0.75rem',
          }}
        >
          <Sparkles size={14} /> AI-Calibrated Learning Track
        </div>
        <h1>
          {getGreeting()}, {name} 👋
        </h1>
        <p>
          You're making steady progress toward your goal: <strong style={{ color: '#ffffff' }}>{goal}</strong>.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
        <Link to="/roadmap" className="btn btn-secondary btn-md">
          <Target size={16} /> Continue Roadmap ({progress}%) <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
