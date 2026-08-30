import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import Input from '../../components/common/Input';
import StepNavigation from '../../components/onboarding/StepNavigation';
import { validateAge, validateRequired } from '../../utils/validation';
import { User, Calendar, Sparkles } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const { data, updateProfile } = useContext(OnboardingContext);

  const [form, setForm] = useState({
    name: data.profile.name || '',
    age: data.profile.age || '',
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
    if (!validateRequired(form.name)) {
      newErrors.name = 'Full Name is required';
    }
    if (!form.age) {
      newErrors.age = 'Age is required';
    } else if (!validateAge(form.age)) {
      newErrors.age = 'Please enter a valid age between 10 and 100';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      updateProfile(form);
      navigate('/onboarding/education');
    }
  };

  const handlePrev = () => {
    navigate('/onboarding/welcome');
  };

  return (
    <OnboardingLayout currentStep={2}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <Sparkles size={12} /> Step 2: Personal Profile
        </span>
        <h2>Tell us a bit about yourself</h2>
        <p>This helps us customize recommendations and communication for you.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <Input
          label="Full Name"
          name="name"
          placeholder="e.g. Alex Johnson"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          icon={User}
          required
        />

        <Input
          label="Age"
          name="age"
          type="number"
          placeholder="e.g. 21"
          value={form.age}
          onChange={handleChange}
          error={errors.age}
          icon={Calendar}
          min="10"
          max="100"
          required
        />
      </div>

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        canProceed={Boolean(form.name && form.age)}
      />
    </OnboardingLayout>
  );
}
