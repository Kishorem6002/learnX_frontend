import { createContext, useState, useEffect } from 'react';

export const OnboardingContext = createContext(null);

const ONBOARDING_STORAGE_KEY = 'learnx_onboarding_state';

const initialOnboardingState = {
  profile: {
    name: '',
    age: '',
  },
  education: {
    level: 'Undergraduate',
    field: '',
    college: '',
    year: '3rd Year',
  },
  resume: {
    uploaded: false,
    fileName: '',
    extractedSkills: [],
  },
  certifications: [],
  selectedSkills: [],
  goal: '',
  aiSummary: '',
};

export const ONBOARDING_STEPS = [
  { id: 1, path: '/onboarding/welcome', title: 'Welcome', xp: 10 },
  { id: 2, path: '/onboarding/profile', title: 'Profile', xp: 20 },
  { id: 3, path: '/onboarding/education', title: 'Education', xp: 30 },
  { id: 4, path: '/onboarding/resume', title: 'Resume', xp: 40 },
  { id: 5, path: '/onboarding/certifications', title: 'Certifications', xp: 50 },
  { id: 6, path: '/onboarding/skills', title: 'Skills', xp: 75 },
  { id: 7, path: '/onboarding/goal', title: 'Goal', xp: 90 },
  { id: 8, path: '/onboarding/summary', title: 'AI Summary', xp: 100 },
];

export function OnboardingProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      if (saved) {
        return { ...initialOnboardingState, ...JSON.parse(saved) };
      }
    } catch {
      // fallback
    }
    return initialOnboardingState;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateProfile = (profileFields) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...profileFields },
    }));
  };

  const updateEducation = (educationFields) => {
    setData((prev) => ({
      ...prev,
      education: { ...prev.education, ...educationFields },
    }));
  };

  const setResume = (resumeData) => {
    setData((prev) => ({
      ...prev,
      resume: { ...prev.resume, ...resumeData },
    }));
  };

  const addCertification = (cert) => {
    const newCert = {
      id: 'cert_' + Date.now(),
      title: cert.title,
      issuer: cert.issuer || 'Online Academy',
      year: cert.year || new Date().getFullYear().toString(),
    };
    setData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, newCert],
    }));
  };

  const removeCertification = (certId) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== certId),
    }));
  };

  const toggleSkill = (skill) => {
    setData((prev) => {
      const exists = prev.selectedSkills.includes(skill);
      const updated = exists
        ? prev.selectedSkills.filter((s) => s !== skill)
        : [...prev.selectedSkills, skill];
      return { ...prev, selectedSkills: updated };
    });
  };

  const setGoal = (goalText) => {
    setData((prev) => ({ ...prev, goal: goalText }));
  };

  const generateAISummary = () => {
    const name = data.profile.name || 'The learner';
    const eduLevel = data.education.level || 'undergraduate';
    const field = data.education.field ? `in ${data.education.field}` : 'in Computer Science & Engineering';
    const college = data.education.college ? `at ${data.education.college}` : '';
    const skillsList = data.selectedSkills.length > 0
      ? data.selectedSkills.slice(0, 4).join(', ')
      : 'Python, JavaScript, and React';
    const certCount = data.certifications.length;
    const certText = certCount > 0 ? ` and holds ${certCount} certified credential${certCount > 1 ? 's' : ''}` : '';

    const summary = `${name} is an active ${eduLevel.toLowerCase()} student ${field} ${college}${certText}. They have demonstrated foundational competence in ${skillsList}, backed by practical software explorations. Their target objective focuses on: "${data.goal || 'Becoming an industry-ready full-stack engineer'}". LearnX AI has synthesized a high-impact, personalized curriculum tailored to bridge their skill gaps and accelerate career readiness.`;

    setData((prev) => ({ ...prev, aiSummary: summary }));
    return summary;
  };

  const resetOnboarding = () => {
    setData(initialOnboardingState);
    localStorage.removeItem(ONBOARDING_STORAGE_KEY);
  };

  return (
    <OnboardingContext.Provider
      value={{
        data,
        updateProfile,
        updateEducation,
        setResume,
        addCertification,
        removeCertification,
        toggleSkill,
        setGoal,
        generateAISummary,
        resetOnboarding,
        steps: ONBOARDING_STEPS,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}
