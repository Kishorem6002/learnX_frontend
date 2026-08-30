import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { OnboardingContext } from '../context/OnboardingContext';
import StepIndicator from '../components/onboarding/StepIndicator';
import { Sparkles, Target, Zap } from 'lucide-react';

export default function OnboardingLayout({ children, currentStep = 1 }) {
  const { steps } = useContext(OnboardingContext);
  const location = useLocation();

  // Find step by path if currentStep not explicitly passed
  const activeStepObj = steps.find((s) => s.path === location.pathname) || steps[currentStep - 1] || steps[0];
  const stepIndex = activeStepObj.id;
  const progressPercent = Math.round((stepIndex / steps.length) * 100);
  const accumulatedXp = activeStepObj.xp * 10;

  return (
    <div className="onboarding-layout">
      {/* Top Header */}
      <header className="onboarding-header-bar">
        <Link to="/onboarding/welcome" className="onboarding-brand">
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <span>LearnX <span style={{ color: 'var(--color-primary)' }}>AI</span></span>
        </Link>

        {/* Gamification Status Badge */}
        <div className="onboarding-gamification-badge">
          <div className="gamification-stat">
            <Target size={14} style={{ color: 'var(--color-primary)' }} />
            <span>Profile: {progressPercent}%</span>
          </div>
          <div style={{ color: 'var(--primary-300)' }}>•</div>
          <div className="gamification-stat xp-stat">
            <Zap size={14} />
            <span>+{accumulatedXp} XP</span>
          </div>
        </div>
      </header>

      {/* Progress Section */}
      <div className="onboarding-progress-section">
        <StepIndicator currentStep={stepIndex} steps={steps} />
      </div>

      {/* Main Step Content */}
      <main className="onboarding-main">
        <div className="onboarding-card">
          {children}
        </div>
      </main>
    </div>
  );
}
