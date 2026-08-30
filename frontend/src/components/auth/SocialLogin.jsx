import Button from '../common/Button';

export default function SocialLogin({ onSocialAuth }) {
  return (
    <div className="social-login-group">
      <Button variant="secondary" onClick={() => onSocialAuth?.('google')}>Continue with Google</Button>
      <Button variant="secondary" onClick={() => onSocialAuth?.('github')}>Continue with GitHub</Button>
    </div>
  );
}
