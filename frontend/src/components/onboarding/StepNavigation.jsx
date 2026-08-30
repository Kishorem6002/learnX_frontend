import Button from '../common/Button';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function StepNavigation({
  onNext,
  onPrev,
  onSkip,
  canProceed = true,
  isLastStep = false,
  nextLabel = 'Continue',
  prevLabel = 'Back',
  skipLabel = 'Skip for now',
  loading = false,
}) {
  return (
    <div className="step-navigation-bar">
      <div>
        {onPrev && (
          <Button
            variant="secondary"
            size="md"
            onClick={onPrev}
            icon={ArrowLeft}
            disabled={loading}
          >
            {prevLabel}
          </Button>
        )}
      </div>

      <div className="step-nav-right">
        {onSkip && (
          <Button
            variant="ghost"
            size="md"
            onClick={onSkip}
            disabled={loading}
          >
            {skipLabel}
          </Button>
        )}

        <Button
          variant="primary"
          size="md"
          onClick={onNext}
          disabled={!canProceed || loading}
          icon={isLastStep ? CheckCircle2 : ArrowRight}
        >
          {loading ? 'Processing...' : isLastStep ? 'Complete Onboarding' : nextLabel}
        </Button>
      </div>
    </div>
  );
}
