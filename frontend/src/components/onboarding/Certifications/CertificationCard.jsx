export default function CertificationCard({ cert, onRemove }) {
  return (
    <div className="certification-card">
      <div>
        <h4>{cert.title}</h4>
        <p>{cert.issuer} &bull; {cert.year}</p>
      </div>
      {onRemove && <button onClick={() => onRemove(cert.id || cert.title)}>&times;</button>}
    </div>
  );
}
