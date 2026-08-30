import PersonalInfo from './PersonalInfo';
import EducationInfo from './EducationInfo';

export default function ProfileForm({ data, onChange }) {
  return (
    <div className="profile-form-wrapper">
      <PersonalInfo data={data} onChange={onChange} />
      <EducationInfo data={data} onChange={onChange} />
    </div>
  );
}
