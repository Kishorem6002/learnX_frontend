import DashboardLayout from '../../layouts/DashboardLayout';
import RoadmapHeader from '../../components/roadmap/RoadmapHeader';
import RoadmapTimeline from '../../components/roadmap/RoadmapTimeline';
import SkillGap from '../../components/roadmap/SkillGap';
import ParticleField from '../../3d/ParticleField';
import Skeleton from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import useRoadmap from '../../hooks/useRoadmap';
import { Compass, Sparkles } from 'lucide-react';

export default function Roadmap() {
  const { roadmap, loading, error, refetch, updateNodeStatus } = useRoadmap();

  return (
    <DashboardLayout>
      <div className="roadmap-page-container animate-fade-in" style={{ position: 'relative' }}>
        {/* Ambient Spatial Atmosphere */}
        <ParticleField count={80} opacity={0.25} />

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Skeleton variant="card" height="240px" />
            <Skeleton variant="card" height="400px" />
          </div>
        ) : error ? (
          <ErrorState
            title="Could not load roadmap"
            message={error}
            onRetry={refetch}
          />
        ) : (
          <>
            {/* Roadmap Summary Header */}
            <RoadmapHeader roadmap={roadmap || {}} />

            {/* Milestone Sequence Timeline */}
            <div style={{ marginTop: '2.5rem', position: 'relative', zIndex: 2 }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                    <Compass size={20} style={{ color: 'var(--color-primary)' }} />
                    <h2 style={{ fontSize: 'var(--font-size-xl)', color: 'var(--color-text-primary)' }}>
                      Milestone Pathway
                    </h2>
                  </div>
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                    Step-by-step curriculum milestones sequenced from foundational concepts to production deployment.
                  </p>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    background: 'var(--primary-50)',
                    color: 'var(--primary-700)',
                    padding: '0.35rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 700,
                    border: '1px solid var(--primary-200)',
                  }}
                >
                  <Sparkles size={13} /> Active Track
                </div>
              </div>

              <RoadmapTimeline
                milestones={roadmap?.milestones || []}
                onUpdateNode={updateNodeStatus}
              />
            </div>

            {/* Skill Gap & Analysis Matrix */}
            {roadmap?.skillAnalysis && (
              <div style={{ position: 'relative', zIndex: 2, marginTop: '2rem' }}>
                <SkillGap skillAnalysis={roadmap.skillAnalysis} />
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
