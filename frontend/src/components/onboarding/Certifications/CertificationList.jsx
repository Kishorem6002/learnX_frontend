import CertificationCard from './CertificationCard';

export default function CertificationList({ items = [], onRemove }) {
  if (items.length === 0) return <p className="text-muted">No certifications added yet.</p>;
  return (
    <div className="certification-list">
      {items.map((c, i) => (
        <CertificationCard key={i} cert={c} onRemove={onRemove} />
      ))}
    </div>
  );
}
