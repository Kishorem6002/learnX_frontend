import Loader from '../../common/Loader';

export default function SummaryLoader({ message = 'AI is analyzing your profile and designing your customized curriculum...' }) {
  return (
    <div className="summary-loader">
      <Loader size="lg" text={message} />
    </div>
  );
}
