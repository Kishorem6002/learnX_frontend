import SkillTile from './SkillTile';

export default function SkillCategory({ category, selectedSkills = [], onToggleSkill }) {
  return (
    <div className="skill-category">
      <h4>{category.category || category.name}</h4>
      <div className="skill-tile-grid">
        {(category.skills || []).map((skill) => (
          <SkillTile key={typeof skill === 'string' ? skill : skill.id} skill={skill} isSelected={selectedSkills.includes(typeof skill === 'string' ? skill : skill.id)} onToggle={() => onToggleSkill?.(typeof skill === 'string' ? skill : skill.id)} />
        ))}
      </div>
    </div>
  );
}
