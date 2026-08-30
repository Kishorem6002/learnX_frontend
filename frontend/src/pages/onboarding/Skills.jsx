import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import StepNavigation from '../../components/onboarding/StepNavigation';
import { skillsCategories } from '../../data/skills';
import { validateSkillsCount } from '../../utils/validation';
import {
  Code2,
  Globe,
  Sparkles,
  Database,
  Binary,
  Cloud,
  Check,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  Globe,
  Sparkles,
  Database,
  Binary,
  Cloud,
};

export default function Skills() {
  const navigate = useNavigate();
  const { data, toggleSkill } = useContext(OnboardingContext);

  const selectedCount = data.selectedSkills.length;
  const isSatisfied = validateSkillsCount(data.selectedSkills, 2);

  const handleNext = () => {
    if (isSatisfied) {
      navigate('/onboarding/goal');
    }
  };

  const handlePrev = () => {
    navigate('/onboarding/certifications');
  };

  return (
    <OnboardingLayout currentStep={6}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <Sparkles size={12} /> Step 6: Target & Current Skills
        </span>
        <h2>Select skills you have or wish to master</h2>
        <p>Choose at least 2 key domains to help our AI craft your prerequisite & advanced roadmap.</p>
      </div>

      {/* Selected Counter Badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div className={`skills-counter-badge ${isSatisfied ? 'valid' : ''}`}>
          {isSatisfied ? <CheckCircle2 size={14} /> : null}
          <span>Selected: {selectedCount} / Minimum 2</span>
        </div>

        {!isSatisfied && (
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--accent-rose)', fontWeight: 600 }}>
            * Please select at least {2 - selectedCount} more skill{2 - selectedCount > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Categorized Skills Grid */}
      <div className="skills-categories-wrapper">
        {skillsCategories.map((category) => {
          const CategoryIcon = ICON_MAP[category.icon] || Code2;

          return (
            <div key={category.id} className="skills-category-block">
              <div className="skills-category-title">
                <CategoryIcon size={16} style={{ color: 'var(--color-primary)' }} />
                <span>{category.name}</span>
              </div>

              <div className="skills-grid">
                {category.skills.map((skill) => {
                  const isSelected = data.selectedSkills.includes(skill);

                  return (
                    <div
                      key={skill}
                      className={`skill-chip ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleSkill(skill)}
                    >
                      <span>{skill}</span>
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        canProceed={isSatisfied}
      />
    </OnboardingLayout>
  );
}
