export default function SkillTile({ skill, isSelected, onToggle }) {
  const name = typeof skill === 'string' ? skill : skill.name;
  return (
    <button type="button" className={`skill-tile ${isSelected ? 'selected' : ''}`} onClick={onToggle}>
      <span>{name}</span>
    </button>
  );
}
