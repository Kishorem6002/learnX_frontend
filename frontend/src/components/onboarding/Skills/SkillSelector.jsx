import SkillCategory from './SkillCategory';

export default function SkillSelector({ categories = [], selectedSkills = [], onToggleSkill }) {
  return (
    <div className="skill-selector">
      {categories.map((cat) => (
        <SkillCategory key={cat.category || cat.name} category={cat} selectedSkills={selectedSkills} onToggleSkill={onToggleSkill} />
      ))}
    </div>
  );
}
