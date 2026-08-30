export default function OnboardingHeader({ stepTitle, stepDescription }) {
  return (
    <header className="onboarding-header">
      <h2>{stepTitle}</h2>
      {stepDescription && <p>{stepDescription}</p>}
    </header>
  );
}
