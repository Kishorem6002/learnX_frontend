import Badge from '../../common/Badge';

export default function ExtractedSkills({ skills = [] }) {
  return (
    <div className="extracted-skills">
      <h4>Skills Extracted from Resume:</h4>
      <div className="skills-tags">
        {skills.map((skill, i) => (
          <Badge key={i} variant="primary">{skill}</Badge>
        ))}
      </div>
    </div>
  );
}
