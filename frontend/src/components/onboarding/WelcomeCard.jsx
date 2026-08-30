import Button from '../common/Button';

export default function WelcomeCard({ onStart }) {
  return (
    <div className="welcome-card">
      <h2>Welcome to your Personalized Learning Journey!</h2>
      <p>Let's calibrate your learning path in just a few quick steps.</p>
      <Button variant="primary" onClick={onStart}>Get Started</Button>
    </div>
  );
}
