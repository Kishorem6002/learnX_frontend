import { useNavigate } from 'react-router-dom';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import Button from '../../components/common/Button';
import { Sparkles, GraduationCap, Award, BrainCircuit, Target, ArrowRight } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/onboarding/profile');
  };

  return (
    <OnboardingLayout currentStep={1}>
      <div className="welcome-hero">
        <div className="welcome-icon-banner animate-bounce-subtle">
          <Sparkles size={36} />
        </div>

        <h2>Welcome to your learning journey 🚀</h2>
        <p className="welcome-subtitle">
          LearnX AI analyzes your background, experience, and aspirations to construct a personalized, adaptive learning roadmap tailored just for you.
        </p>

        <div className="welcome-benefits-grid">
          <div className="welcome-benefit-card">
            <div className="welcome-benefit-icon">
              <GraduationCap size={18} />
            </div>
            <div>
              <h4>Academic Context</h4>
              <p>Tailored to your degree, branch, and current semester.</p>
            </div>
          </div>

          <div className="welcome-benefit-card">
            <div className="welcome-benefit-icon">
              <BrainCircuit size={18} />
            </div>
            <div>
              <h4>Skill Matrix & Resume</h4>
              <p>Extract existing strengths and identify skill gaps.</p>
            </div>
          </div>

          <div className="welcome-benefit-card">
            <div className="welcome-benefit-icon">
              <Award size={18} />
            </div>
            <div>
              <h4>Verified Certifications</h4>
              <p>Recognize previous achievements and skip redundant modules.</p>
            </div>
          </div>

          <div className="welcome-benefit-card">
            <div className="welcome-benefit-icon">
              <Target size={18} />
            </div>
            <div>
              <h4>Goal-Driven Roadmap</h4>
              <p>Clear milestone progression toward your dream job role.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.25rem', fontSize: 'var(--font-size-base)' }}>
            Let's personalize your learning path.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={handleStart}
            icon={ArrowRight}
            style={{ minWidth: '220px', margin: '0 auto' }}
          >
            Get Started
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
}
