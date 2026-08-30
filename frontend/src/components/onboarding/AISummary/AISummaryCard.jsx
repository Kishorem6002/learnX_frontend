export default function AISummaryCard({ summary, roadmapHighlight }) {
  return (
    <div className="ai-summary-card">
      <h3>✨ AI Generated Learning Pathway</h3>
      <p className="summary-text">{summary || 'Personalized roadmap synthesized based on your resume, target goals, and skill gaps.'}</p>
      {roadmapHighlight && (
        <div className="roadmap-highlight">
          <h4>Initial Focus Areas:</h4>
          <ul>
            {roadmapHighlight.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
