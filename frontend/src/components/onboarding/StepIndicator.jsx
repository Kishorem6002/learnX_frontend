import { Check } from 'lucide-react';

export default function StepIndicator({ currentStep = 1, steps = [] }) {
  const progressPercent = Math.round((currentStep / steps.length) * 100);

  return (
    <div className="step-indicator-container">
      <div className="step-indicator-header">
        <span className="step-indicator-title">
          Step {currentStep} of {steps.length}: <span style={{ color: 'var(--color-primary)' }}>{steps[currentStep - 1]?.title}</span>
        </span>
        <span className="step-indicator-percent">{progressPercent}% Completed</span>
      </div>

      <div className="step-dots-row">
        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;

          return (
            <div
              key={step.id}
              className={`step-pill ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
            >
              <div className="step-pill-number">
                {isCompleted ? <Check size={12} strokeWidth={3} /> : step.id}
              </div>
              <span style={{ fontSize: '11px', whiteSpace: 'nowrap' }}>{step.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
