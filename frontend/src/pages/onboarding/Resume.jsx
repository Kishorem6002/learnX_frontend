import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import StepNavigation from '../../components/onboarding/StepNavigation';
import { mockResumeExtractedSkills } from '../../data/skills';
import { FileText, UploadCloud, CheckCircle2, Trash2, Sparkles } from 'lucide-react';

export default function Resume() {
  const navigate = useNavigate();
  const { data, setResume } = useContext(OnboardingContext);

  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState(data.resume.fileName || '');
  const [isUploaded, setIsUploaded] = useState(data.resume.uploaded || false);
  const [extractedSkills, setExtractedSkills] = useState(
    data.resume.extractedSkills?.length > 0 ? data.resume.extractedSkills : []
  );

  const handleSimulatedUpload = (file) => {
    const fName = file?.name || 'Resume_2026.pdf';
    setFileName(fName);
    setIsUploaded(true);
    setExtractedSkills(mockResumeExtractedSkills);

    setResume({
      uploaded: true,
      fileName: fName,
      extractedSkills: mockResumeExtractedSkills,
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleSimulatedUpload(e.target.files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSimulatedUpload(e.dataTransfer.files[0]);
    }
  };

  const handleRemove = () => {
    setFileName('');
    setIsUploaded(false);
    setExtractedSkills([]);
    setResume({
      uploaded: false,
      fileName: '',
      extractedSkills: [],
    });
  };

  const handleNext = () => {
    navigate('/onboarding/certifications');
  };

  const handleSkip = () => {
    navigate('/onboarding/certifications');
  };

  const handlePrev = () => {
    navigate('/onboarding/education');
  };

  return (
    <OnboardingLayout currentStep={4}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <FileText size={12} /> Step 4: Resume Parsing (Optional)
        </span>
        <h2>Upload your resume to auto-detect skills</h2>
        <p>Our mock parser will extract relevant proficiencies to fast-track your curriculum setup.</p>
      </div>

      {!isUploaded ? (
        <div
          className={`resume-dropzone-box ${isDragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('resume-file-upload').click()}
        >
          <input
            id="resume-file-upload"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          <div className="dropzone-icon">
            <UploadCloud size={28} />
          </div>

          <h3 style={{ fontSize: 'var(--font-size-base)', marginBottom: '0.25rem' }}>
            Click to upload or drag & drop your resume
          </h3>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
            Supports PDF, DOC, DOCX (Max size: 5MB)
          </p>
        </div>
      ) : (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.25rem',
              backgroundColor: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle2 size={22} style={{ color: '#059669' }} />
              <div>
                <h4 style={{ fontSize: 'var(--font-size-sm)', color: '#065f46' }}>
                  {fileName}
                </h4>
                <span style={{ fontSize: 'var(--font-size-xs)', color: '#047857' }}>
                  Resume uploaded & parsed successfully
                </span>
              </div>
            </div>

            <button
              type="button"
              className="delete-btn"
              onClick={handleRemove}
              title="Remove resume"
            >
              <Trash2 size={16} />
            </button>
          </div>

          {/* Extracted Skills Preview */}
          <div className="extracted-skills-card animate-fade-in">
            <div className="extracted-skills-header">
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
              <span>Extracted Skills from Resume</span>
            </div>
            <div className="extracted-tags">
              {extractedSkills.map((skill) => (
                <span key={skill} className="extracted-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        onSkip={!isUploaded ? handleSkip : undefined}
        canProceed={true}
        nextLabel={isUploaded ? 'Continue' : 'Continue'}
      />
    </OnboardingLayout>
  );
}
