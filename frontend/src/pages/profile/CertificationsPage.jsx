import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { OnboardingContext } from '../../context/OnboardingContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import ProfileHeader from '../../components/profile/ProfileHeader';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Skeleton from '../../components/common/Skeleton';
import EmptyState from '../../components/common/EmptyState';
import useUserProfile from '../../hooks/useUserProfile';
import { Award, Plus, Trash2, ShieldCheck, CheckCircle } from 'lucide-react';

export default function CertificationsPage() {
  const { user } = useContext(AuthContext);
  const { data: onboardingData } = useContext(OnboardingContext);
  const { certifications, loading, addCertification, deleteCertification } = useUserProfile();

  const [showAddForm, setShowAddForm] = useState(false);
  const [newCert, setNewCert] = useState({
    title: '',
    issuer: '',
    year: new Date().getFullYear().toString(),
  });
  const [error, setError] = useState('');

  const certificationsList = Array.isArray(certifications) && certifications.length > 0
    ? certifications
    : onboardingData.certifications || [];

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newCert.title.trim()) {
      setError('Certification name is required');
      return;
    }
    await addCertification({
      id: 'cert_' + Date.now(),
      title: newCert.title.trim(),
      issuer: newCert.issuer.trim() || 'Verified Provider',
      year: newCert.year.trim() || String(new Date().getFullYear()),
    });
    setNewCert({ title: '', issuer: '', year: new Date().getFullYear().toString() });
    setError('');
    setShowAddForm(false);
  };

  return (
    <DashboardLayout>
      <div className="certifications-profile-container animate-fade-in">
        {/* Profile Header & Tabs */}
        <ProfileHeader user={user} profileData={onboardingData.profile} />

        {/* Certifications Management Card */}
        <div className="dashboard-card">
          <div className="dashboard-card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="dashboard-card-title">
                <Award size={18} style={{ color: 'var(--color-primary)' }} />
                <span>Verified Credentials & Licenses</span>
              </div>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
                Your verified credentials recognize prior learning and allow LearnX AI to calibrate your roadmap.
              </p>
            </div>

            <Button
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => setShowAddForm(true)}
            >
              Add Certification
            </Button>
          </div>

          {/* Add Certification Inline Form */}
          {showAddForm && (
            <form
              onSubmit={handleAdd}
              style={{
                padding: '1.25rem',
                background: 'var(--primary-50)',
                border: '1.5px solid var(--primary-200)',
                borderRadius: 'var(--radius-xl)',
                marginBottom: '1.5rem',
              }}
              className="animate-fade-in"
            >
              <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: '1rem', color: 'var(--primary-900)' }}>
                Add New Credential
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                <Input
                  label="Certification Name"
                  placeholder="e.g. AWS Certified Solutions Architect"
                  value={newCert.title}
                  onChange={(e) => {
                    setNewCert({ ...newCert, title: e.target.value });
                    if (error) setError('');
                  }}
                  error={error}
                  required
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                  <Input
                    label="Issuing Organization"
                    placeholder="e.g. Amazon Web Services"
                    value={newCert.issuer}
                    onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                  />
                  <Input
                    label="Issue Year"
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
                    Save Credential
                  </Button>
                </div>
              </div>
            </form>
          )}

          {/* Certifications List */}
          {loading ? (
            <Skeleton variant="card" height="70px" count={3} />
          ) : certificationsList.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {certificationsList.map((cert) => (
                <div
                  key={cert.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.125rem 1.25rem',
                    background: 'var(--color-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)',
                    transition: 'all var(--transition-fast)',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'var(--primary-100)',
                        color: 'var(--primary-700)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Award size={22} />
                    </div>

                    <div>
                      <h4 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                        {cert.title}
                      </h4>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.1rem' }}>
                        <ShieldCheck size={12} style={{ color: '#10b981' }} />
                        Issued by {cert.issuer} &bull; {cert.year} &bull; Verified
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => {
                        if (window.confirm(`Delete ${cert.title}?`)) {
                          deleteCertification(cert.id);
                        }
                      }}
                      title="Delete certification"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No credentials added"
              description="Add your certifications or licenses to showcase verified domain mastery."
              actionText="Add Certification"
              onAction={() => setShowAddForm(true)}
            />
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
