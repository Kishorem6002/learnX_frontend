export default function Tooltip({ text, children, position = 'top' }) {
  return (
    <div className="tooltip-wrapper">
      {children}
      <span className={`tooltip-box tooltip-${position}`}>{text}</span>
    </div>
  );
}
