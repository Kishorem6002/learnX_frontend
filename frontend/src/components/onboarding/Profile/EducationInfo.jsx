import Input from '../../common/Input';
import Select from '../../common/Select';

export default function EducationInfo({ data = {}, onChange }) {
  return (
    <div className="education-info-fields">
      <h3>Education & Background</h3>
      <Input label="Institution / University" value={data.school || ''} onChange={(e) => onChange?.('school', e.target.value)} />
      <Select label="Highest Degree" value={data.degree || ''} options={['High School', 'Bachelor', 'Master', 'PhD', 'Self-Taught']} onChange={(e) => onChange?.('degree', e.target.value)} />
    </div>
  );
}
