import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import StepNavigation from '../../components/onboarding/StepNavigation';
import { validateRequired } from '../../utils/validation';
import { GraduationCap, Building2, BookOpen } from 'lucide-react';

const EDUCATION_LEVELS = [
  'High School',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
  'PhD',
  'Other',
];

const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Final Year',
  'Graduated / Alumni',
];

export default function Education() {
  const navigate = useNavigate();
  const { data, updateEducation } = useContext(OnboardingContext);

  const [form, setForm] = useState({
    level: data.education.level || 'Undergraduate',
    field: data.education.field || '',
    college: data.education.college || '',
    year: data.education.year || '3rd Year',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!validateRequired(form.level)) {
      newErrors.level = 'Education level is required';
    }
    if (!validateRequired(form.field)) {
      newErrors.field = 'Field / Branch is required';
    }
    if (!validateRequired(form.college)) {
      newErrors.college = 'College / University is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      updateEducation(form);
      navigate('/onboarding/resume');
    }
  };

  const handlePrev = () => {
    navigate('/onboarding/profile');
  };

  return (
    <OnboardingLayout currentStep={3}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <GraduationCap size={12} /> Step 3: Education Background
        </span>
        <h2>What is your educational background?</h2>
        <p>This allows us to calibrate foundational course modules to your level.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <Select
          label="Highest Level of Education"
          name="level"
          value={form.level}
          onChange={handleChange}
          options={EDUCATION_LEVELS}
          error={errors.level}
          required
        />

        <Select
          label="Current Academic Year"
          name="year"
          value={form.year}
          onChange={handleChange}
          options={YEAR_OPTIONS}
          error={errors.year}
          required
        />

        <div style={{ gridColumn: '1 / -1' }}>
          <Input
            label="Field / Branch of Study"
            name="field"
            placeholder="e.g. Computer Science, Information Technology, Electronics"
            value={form.field}
            onChange={handleChange}
            error={errors.field}
            icon={BookOpen}
            required
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <Input
            label="College / University"
            name="college"
            placeholder="e.g. Stanford University / National Institute of Tech"
            value={form.college}
            onChange={handleChange}
            error={errors.college}
            icon={Building2}
            required
          />
        </div>
      </div>

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        canProceed={Boolean(form.field && form.college)}
      />
    </OnboardingLayout>
  );
}
