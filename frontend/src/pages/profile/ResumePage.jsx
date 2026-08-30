import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { OnboardingContext } from '../../context/OnboardingContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import ProfileHeader from '../../components/profile/ProfileHeader';
import { FileText, UploadCloud, CheckCircle2, Sparkles, Edit3, Download } from 'lucide-react';

export default function ResumePage() {
  const { user } = useContext(AuthContext);
  const { data, setResume } = useContext(OnboardingContext);

  const [extractedSkills, setExtractedSkills] = useState(() => {
    return data.resume?.extractedSkills?.length > 0
      ? data.resume.extractedSkills
      : ['Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'HTML', 'CSS'];
  });

  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState('');

  const resumeFileName = data.resume?.fileName || (user?.name ? `${user.name.toLowerCase().replace(/\s+/g, '_')}_resume.pdf` : 'learner_resume.pdf');

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkillInput.trim() && !extractedSkills.includes(newSkillInput.trim())) {
      const updated = [...extractedSkills, newSkillInput.trim()];
      setExtractedSkills(updated);
      setResume({ extractedSkills: updated });
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    const updated = extractedSkills.filter((s) => s !== skill);
    setExtractedSkills(updated);
    setResume({ extractedSkills: updated });
  };

  return (
    <DashboardLayout>
      <div className="resume-profile-container animate-fade-in">
        {/* Profile Header & Tabs */}
        <ProfileHeader user={user} profileData={data.profile} />

        {/* Uploaded Resume Card */}
        <div className="dashboard-card">
          <div className="dashboard-card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div className="dashboard-card-title">
              <FileText size={18} style={{ color: 'var(--color-primary)' }} />
              <span>Uploaded Career Resume</span>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => alert('Resume upload dialog opened for FastAPI parsing.')}
            >
              <UploadCloud size={14} /> Replace Resume
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.25rem 1.5rem',
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-lg)',
                  background: '#fee2e2',
                  color: '#dc2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <FileText size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                  {resumeFileName}
                </h4>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  Verified Resume &bull; PDF format &bull; AI Parsed
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => alert('Downloading resume file...')}
                title="Download PDF"
              >
                <Download size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Extracted Skills Section */}
        <div className="dashboard-card">
          <div className="dashboard-card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="dashboard-card-title">
                <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
                <span>Extracted Skills from Resume</span>
              </div>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
                Skills parsed from your resume and mapped to your roadmap baseline.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setIsEditingSkills(!isEditingSkills)}
            >
              <Edit3 size={14} /> {isEditingSkills ? 'Done Editing' : 'Edit Skills'}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {extractedSkills.map((skill) => (
              <span
                key={skill}
                className="extracted-tag"
                style={{
                  fontSize: 'var(--font-size-xs)',
                  padding: '0.4rem 0.75rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <CheckCircle2 size={12} style={{ color: '#10b981' }} />
                {skill}
                {isEditingSkills && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--accent-rose)',
                      cursor: 'pointer',
                      display: 'flex',
                      padding: 0,
                      marginLeft: '4px',
                    }}
                    title="Remove skill"
                  >
                    &times;
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditingSkills && (
            <form onSubmit={handleAddSkill} style={{ display: 'flex', gap: '0.5rem', maxWidth: '380px', width: '100%' }}>
              <input
                type="text"
                placeholder="Add another skill..."
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                className="input-field"
                style={{ fontSize: 'var(--font-size-xs)' }}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Add
              </button>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
