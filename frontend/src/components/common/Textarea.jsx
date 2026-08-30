export default function Textarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  error,
  helperText,
  name,
  id,
  required = false,
  className = '',
  ...props
}) {
  const areaId = id || name;
  return (
    <div className={`textarea-group ${className}`}>
      {label && (
        <label htmlFor={areaId} className="textarea-label">
          {label} {required && <span style={{ color: 'var(--accent-rose)' }}>*</span>}
        </label>
      )}
      <textarea
        id={areaId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className={`textarea-field ${error ? 'input-error' : ''}`}
        {...props}
      />
      {error && <span className="input-error-msg">{error}</span>}
      {!error && helperText && <span className="input-helper">{helperText}</span>}
    </div>
  );
}
