export default function GoalSuggestions({ suggestions = [], onSelect }) {
  return (
    <div className="goal-suggestions">
      <p className="text-sm">Suggestions:</p>
      <div className="suggestions-list">
        {suggestions.map((s, idx) => (
          <button key={idx} type="button" className="suggestion-chip" onClick={() => onSelect?.(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
