import Textarea from '../../common/Textarea';
import CharacterCounter from './CharacterCounter';

export default function GoalInput({ value = '', onChange, maxLength = 300 }) {
  return (
    <div className="goal-input-container">
      <Textarea label="What is your primary learning goal?" value={value} onChange={(e) => onChange?.(e.target.value)} placeholder="e.g. Become a Senior Full-Stack Engineer specializing in Cloud Native Architectures within 6 months..." maxLength={maxLength} />
      <CharacterCounter current={value.length} max={maxLength} />
    </div>
  );
}
