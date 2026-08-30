import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import StepNavigation from '../../components/onboarding/StepNavigation';
import { validateGoal } from '../../utils/validation';
import { Target, Lightbulb } from 'lucide-react';

const MIN_GOAL_CHARS = 25;
const MAX_GOAL_CHARS = 500;

export default function Goal() {
  const navigate = useNavigate();
  const { data, setGoal, generateAISummary } = useContext(OnboardingContext);

  const [goalText, setGoalText] = useState(data.goal || '');
  const [touched, setTouched] = useState(false);

  const charCount = goalText.trim().length;
  const isSatisfied = validateGoal(goalText, MIN_GOAL_CHARS);

  const handleChange = (e) => {
    setGoalText(e.target.value);
    setGoal(e.target.value);
  };

  const handleNext = () => {
    setTouched(true);
    if (isSatisfied) {
      generateAISummary();
      navigate('/onboarding/summary');
    }
  };

  const handlePrev = () => {
    navigate('/onboarding/skills');
  };

  const handleUseSuggestion = (suggestion) => {
    setGoalText(suggestion);
    setGoal(suggestion);
  };

  return (
    <OnboardingLayout currentStep={7}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <Target size={12} /> Step 7: Goals & Learning Focus
        </span>
        <h2>Tell us about your current state and your goal</h2>
        <p>Describe your current knowledge, experience, challenges, and what you want to achieve.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="textarea-group">
          <label htmlFor="goal-textarea" className="textarea-label">
            Your Background & Objective <span style={{ color: 'var(--accent-rose)' }}>*</span>
          </label>
          <textarea
            id="goal-textarea"
            rows={5}
            placeholder="I am currently studying IT and have basic knowledge of Python and web development. I have built a few projects but want to improve my problem-solving and development skills. My goal is to become a full-stack developer and get an industry-ready software engineering role."
            value={goalText}
            onChange={handleChange}
            onBlur={() => setTouched(true)}
            maxLength={MAX_GOAL_CHARS}
            className={`textarea-field ${touched && !isSatisfied ? 'input-error' : ''}`}
            style={{ fontSize: 'var(--font-size-sm)', lineHeight: '1.6' }}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 'var(--font-size-xs)',
              marginTop: '0.25rem',
            }}
          >
            <div>
              {touched && !isSatisfied && (
                <span className="input-error-msg">
                  Please enter at least {MIN_GOAL_CHARS} characters ({MIN_GOAL_CHARS - charCount} remaining)
                </span>
              )}
            </div>
            <span style={{ color: charCount > 0 && isSatisfied ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 600 }}>
              {charCount} / {MAX_GOAL_CHARS} characters
            </span>
          </div>
        </div>

        {/* Suggestions Card */}
        <div
          style={{
            padding: '1rem 1.25rem',
            background: 'var(--color-bg)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.625rem', color: 'var(--color-text-primary)' }}>
            <Lightbulb size={16} style={{ color: 'var(--xp-gold)' }} />
            <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700 }}>Quick Goal Templates:</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() =>
                handleUseSuggestion(
                  'I am currently an undergraduate student aiming to become a full-stack engineer. I want to master React, Node.js, and cloud deployments to prepare for internship roles.'
                )
              }
              className="btn btn-ghost btn-sm"
              style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.5rem 0.75rem', fontSize: '11px', lineHeight: 1.4 }}
            >
              🚀 "Undergraduate aiming for Full-Stack Software Engineering internships..."
            </button>

            <button
              type="button"
              onClick={() =>
                handleUseSuggestion(
                  'I have foundational Python and math skills and want to specialize in Machine Learning and AI agents. My goal is to build deep learning models and deploy production AI applications.'
                )
              }
              className="btn btn-ghost btn-sm"
              style={{ justifyContent: 'flex-start', textAlign: 'left', height: 'auto', padding: '0.5rem 0.75rem', fontSize: '11px', lineHeight: 1.4 }}
            >
              🤖 "Transition into Machine Learning, Deep Learning, and AI Engineering..."
            </button>
          </div>
        </div>
      </div>

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        canProceed={isSatisfied}
      />
    </OnboardingLayout>
  );
}
