import RoadmapNode from './RoadmapNode';

export default function RoadmapTimeline({ milestones = [] }) {
  return (
    <div className="roadmap-timeline-container animate-fade-in">
      {milestones.map((milestone, idx) => (
        <RoadmapNode
          key={milestone.id}
          milestone={milestone}
          isLast={idx === milestones.length - 1}
        />
      ))}
    </div>
  );
}
