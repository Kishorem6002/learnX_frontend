import Button from '../../common/Button';

export default function SummaryActions({ onAccept, onCustomize, isSubmitting }) {
  return (
    <div className="summary-actions">
      <Button variant="secondary" onClick={onCustomize} disabled={isSubmitting}>Customize Roadmap</Button>
      <Button variant="primary" onClick={onAccept} disabled={isSubmitting}>Accept & Launch Dashboard</Button>
    </div>
  );
}
