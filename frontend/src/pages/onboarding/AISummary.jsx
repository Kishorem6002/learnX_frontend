import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import { AuthContext } from '../../context/AuthContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import StepNavigation from '../../components/onboarding/StepNavigation';
import LearningOrb from '../../3d/LearningOrb';
import DepthCard from '../../3d/DepthCard';
import {
  Sparkles,
  GraduationCap,
  Award,
  Layers,
  FileText,
  Target,
  Zap,
} from 'lucide-react';

export default function AISummary() {
  const navigate = useNavigate();
  const { data, generateAISummary } = useContext(OnboardingContext);
  const { setOnboardingComplete } = useContext(AuthContext);

  useEffect(() => {
    if (!data.aiSummary && generateAISummary) {
      generateAISummary();
    }
  }, [data.aiSummary, generateAISummary]);

  const handleFinish = () => {
    setOnboardingComplete();
    navigate('/dashboard');
  };

  const handlePrev = () => {
    navigate('/onboarding/goal');
  };

  return (
    <OnboardingLayout currentStep={8}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <Sparkles size={12} /> Step 8: Profile Calibration
        </span>
        <h2>Your Learner Profile & AI Synthesis</h2>
        <p>Your inputs, resume skills, and target career goal have converged into your personalized knowledge roadmap.</p>
      </div>

      {/* AI Synthesis Hero Card */}
      <DepthCard maxTilt={4} scaleOnHover={1.01}>
        <div
          className="ai-summary-highlight-card animate-scale-in"
          style={{
            background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 70%, #1e1035 100%)',
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 20px 40px rgba(124, 58, 237, 0.25)',
            padding: '2rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    background: 'rgba(255, 255, 255, 0.15)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#c4b5fd',
                  }}
                >
                  <Sparkles size={13} /> AI Synthesized Profile
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: 'var(--font-size-xs)', color: '#fbbf24', fontWeight: 800 }}>
                  <Zap size={14} fill="currentColor" />
                  <span>+1,000 XP Calibration Bonus</span>
                </div>
              </div>

              <p style={{ fontSize: 'var(--font-size-xs)', lineHeight: 1.7, color: '#e2e8f0', fontWeight: 500 }}>
                {data.aiSummary ||
                  `The learner is an active student in ${
                    data.education?.field || 'Information Technology'
                  } with foundational knowledge in ${
                    data.selectedSkills?.slice(0, 3).join(', ') || 'software engineering'
                  }. Their goal is centered on: "${
                    data.goal || 'Becoming an industry-ready full-stack software engineer'
                  }". LearnX AI has generated a customized roadmap to accelerate project competency and industry readiness.`}
              </p>
            </div>

            {/* Pulsing Visual Orb */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <LearningOrb size={150} color={0x7c3aed} />
            </div>
          </div>
        </div>
      </DepthCard>

      {/* Compact Breakdown Grid */}
      <div className="summary-compact-grid" style={{ marginTop: '1.5rem' }}>
        <div className="summary-tile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <GraduationCap size={14} style={{ color: 'var(--color-primary)' }} />
            <h4>Education</h4>
          </div>
          <p>{data.education?.level || 'Undergraduate'} &bull; {data.education?.year || '3rd Year'}</p>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            {data.education?.field || 'Computer Science'} ({data.education?.college || 'University'})
          </span>
        </div>

        <div className="summary-tile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Layers size={14} style={{ color: 'var(--color-primary)' }} />
            <h4>Selected Target Skills ({data.selectedSkills?.length || 0})</h4>
          </div>
          <div className="tags-list">
            {data.selectedSkills?.map((s) => (
              <span key={s} className="extracted-tag" style={{ fontSize: '10px', padding: '0.2rem 0.5rem' }}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="summary-tile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Award size={14} style={{ color: 'var(--color-primary)' }} />
            <h4>Certifications</h4>
          </div>
          {data.certifications?.length > 0 ? (
            <p style={{ fontSize: 'var(--font-size-xs)' }}>
              {data.certifications.map((c) => c.title).join(', ')}
            </p>
          ) : (
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
              None added
            </span>
          )}
        </div>

        <div className="summary-tile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <FileText size={14} style={{ color: 'var(--color-primary)' }} />
            <h4>Resume Status</h4>
          </div>
          {data.resume?.uploaded ? (
            <div>
              <p style={{ fontSize: 'var(--font-size-xs)', color: '#059669', fontWeight: 600 }}>
                ✓ {data.resume.fileName || 'Parsed Resume'}
              </p>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {data.resume.extractedSkills?.length || 0} skills auto-extracted
              </span>
            </div>
          ) : (
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
              Skipped for now
            </span>
          )}
        </div>

        <div className="summary-tile" style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Target size={14} style={{ color: 'var(--color-primary)' }} />
            <h4>Primary Career Goal</h4>
          </div>
          <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
            "{data.goal || 'Master full-stack software development and crack tech interviews.'}"
          </p>
        </div>
      </div>

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleFinish}
        canProceed={true}
        isLastStep={true}
      />
    </OnboardingLayout>
  );
}
