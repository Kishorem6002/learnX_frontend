export default function ResumePreview({ file, onRemove }) {
  return (
    <div className="resume-preview">
      <span>📄 {file?.name || 'Resume.pdf'}</span>
      {onRemove && <button onClick={onRemove}>Remove</button>}
    </div>
  );
}
