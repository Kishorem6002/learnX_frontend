export default function CharacterCounter({ current = 0, max = 300 }) {
  return (
    <div className="character-counter text-xs text-muted">
      <span>{current} / {max} characters</span>
    </div>
  );
}
