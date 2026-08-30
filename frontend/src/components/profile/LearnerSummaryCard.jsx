import { useState } from 'react';
import { Sparkles, RotateCw } from 'lucide-react';

export default function LearnerSummaryCard({ summary, onRegenerate }) {
  const [loading, setLoading] = useState(false);

  const handleRegenerate = () => {
    setLoading(true);
    setTimeout(() => {
      onRegenerate?.();
      setLoading(false);
      alert('AI Learner Summary refreshed with latest skill & course achievements!');
    }, 400);
  };

  return (
    <div
      className="dashboard-card"
      style={{
        background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
        border: '1.5px solid var(--primary-200)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
          <h3 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--primary-900)' }}>
            AI Learner Profile Synthesis
          </h3>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={handleRegenerate}
          disabled={loading}
          style={{ fontSize: '11px', color: 'var(--color-primary)' }}
        >
          <RotateCw size={12} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Synthesizing...' : 'Regenerate'}
        </button>
      </div>

      <p style={{ fontSize: 'var(--font-size-xs)', lineHeight: 1.7, color: '#334155', fontWeight: 500 }}>
        {summary ||
          'The learner is an undergraduate student with core strengths in JavaScript, React, and fundamental programming concepts. Their target objective is to become an industry-ready Full Stack Software Engineer. The engine has constructed an adaptive curriculum focused on advanced React, backend microservices with Node.js, and database optimization.'}
      </p>
    </div>
  );
}
