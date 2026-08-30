import { GraduationCap, User, Calendar, BookOpen, Building2 } from 'lucide-react';

export default function ProfileInfo({ profile = {}, education = {} }) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <h3 className="dashboard-card-title">Academic & Identity Information</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <User size={12} /> Full Name
          </span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {profile.name || 'Kishore M'}
          </p>
        </div>

        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Calendar size={12} /> Age
          </span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {profile.age ? `${profile.age} Years Old` : '21 Years Old'}
          </p>
        </div>

        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <GraduationCap size={12} /> Level of Education
          </span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {education.level || 'Undergraduate'} &bull; {education.year || '3rd Year'}
          </p>
        </div>

        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <BookOpen size={12} /> Field / Branch of Study
          </span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {education.field || 'Information Technology & Software Engineering'}
          </p>
        </div>

        <div style={{ gridColumn: '1 / -1', padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Building2 size={12} /> University / Institution
          </span>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)', marginTop: '0.2rem' }}>
            {education.college || 'National Institute of Engineering & Technology'}
          </p>
        </div>
      </div>
    </div>
  );
}
