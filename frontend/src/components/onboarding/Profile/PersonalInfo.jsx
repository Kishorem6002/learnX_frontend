import Input from '../../common/Input';

export default function PersonalInfo({ data = {}, onChange }) {
  return (
    <div className="personal-info-fields">
      <h3>Personal Information</h3>
      <Input label="Full Name" value={data.name || ''} onChange={(e) => onChange?.('name', e.target.value)} />
      <Input label="Current Role / Title" value={data.role || ''} onChange={(e) => onChange?.('role', e.target.value)} />
      <Input label="Location" value={data.location || ''} onChange={(e) => onChange?.('location', e.target.value)} />
    </div>
  );
}
