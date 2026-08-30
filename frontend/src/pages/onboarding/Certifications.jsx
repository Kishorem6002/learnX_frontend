import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnboardingContext } from '../../context/OnboardingContext';
import OnboardingLayout from '../../layouts/OnboardingLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import StepNavigation from '../../components/onboarding/StepNavigation';
import { Award, Plus, Trash2, CheckCircle, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  const navigate = useNavigate();
  const { data, addCertification, removeCertification } = useContext(OnboardingContext);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newCert, setNewCert] = useState({
    title: '',
    issuer: '',
    year: new Date().getFullYear().toString(),
  });
  const [error, setError] = useState('');

  const handleAddCert = (e) => {
    e.preventDefault();
    if (!newCert.title.trim()) {
      setError('Certification name is required');
      return;
    }

    addCertification({
      title: newCert.title.trim(),
      issuer: newCert.issuer.trim() || 'Verified Provider',
      year: newCert.year.trim() || '2026',
    });

    setNewCert({ title: '', issuer: '', year: new Date().getFullYear().toString() });
    setError('');
    setShowAddForm(false);
  };

  const handleNext = () => {
    navigate('/onboarding/skills');
  };

  const handlePrev = () => {
    navigate('/onboarding/resume');
  };

  const handleSkip = () => {
    navigate('/onboarding/skills');
  };

  return (
    <OnboardingLayout currentStep={5}>
      <div className="onboarding-step-header">
        <span className="badge-tag">
          <Award size={12} /> Step 5: Certifications & Credentials
        </span>
        <h2>Add your completed certifications</h2>
        <p>List any external certificates or licenses you've earned (e.g. AWS, NVIDIA, Meta, Coursera).</p>
      </div>

      <div className="certifications-container">
        {/* Certifications List */}
        {data.certifications.length === 0 && !showAddForm ? (
          <div
            style={{
              padding: '2.5rem 1.5rem',
              textAlign: 'center',
              background: 'var(--color-bg)',
              border: '1px dashed var(--color-border)',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            <ShieldCheck size={36} style={{ color: 'var(--color-text-muted)', marginBottom: '0.75rem' }} />
            <h4 style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>
              No certifications added yet
            </h4>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
              Add credentials to showcase your existing expertise.
            </p>
            <Button
              variant="secondary"
              size="md"
              icon={Plus}
              onClick={() => setShowAddForm(true)}
            >
              Add Certification
            </Button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data.certifications.map((cert) => (
              <div key={cert.id} className="cert-card-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: 'var(--radius-lg)',
                      background: 'var(--primary-100)',
                      color: 'var(--primary-700)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Award size={20} />
                  </div>
                  <div className="cert-info">
                    <h4>{cert.title}</h4>
                    <p>
                      {cert.issuer} &bull; {cert.year}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => removeCertification(cert.id)}
                  title="Remove certification"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Certification Form */}
        {showAddForm ? (
          <form
            onSubmit={handleAddCert}
            style={{
              padding: '1.25rem',
              background: 'var(--primary-50)',
              border: '1.5px solid var(--primary-200)',
              borderRadius: 'var(--radius-xl)',
              marginTop: '0.5rem',
            }}
            className="animate-fade-in"
          >
            <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: '1rem', color: 'var(--primary-900)' }}>
              New Certification Details
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <Input
                label="Certification Name"
                placeholder="e.g. NVIDIA Deep Learning Fundamentals"
                value={newCert.title}
                onChange={(e) => {
                  setNewCert({ ...newCert, title: e.target.value });
                  if (error) setError('');
                }}
                error={error}
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
                <Input
                  label="Issuing Organization"
                  placeholder="e.g. NVIDIA, AWS, Google"
                  value={newCert.issuer}
                  onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                />
                <Input
                  label="Year"
                  type="number"
                  placeholder="2026"
                  value={newCert.year}
                  onChange={(e) => setNewCert({ ...newCert, year: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  icon={CheckCircle}
                >
                  Save Certification
                </Button>
              </div>
            </div>
          </form>
        ) : (
          data.certifications.length > 0 && (
            <div style={{ marginTop: '0.5rem' }}>
              <Button
                variant="outline"
                size="sm"
                icon={Plus}
                onClick={() => setShowAddForm(true)}
              >
                + Add Another Certification
              </Button>
            </div>
          )
        )}
      </div>

      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        onSkip={data.certifications.length === 0 ? handleSkip : undefined}
        canProceed={true}
      />
    </OnboardingLayout>
  );
}
