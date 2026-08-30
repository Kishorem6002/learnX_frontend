export default function Select({
  label,
  value,
  onChange,
  options = [],
  name,
  id,
  error,
  helperText,
  required = false,
  placeholder = 'Select an option',
  className = '',
  ...props
}) {
  const selectId = id || name;
  return (
    <div className={`select-group ${className}`}>
      {label && (
        <label htmlFor={selectId} className="select-label">
          {label} {required && <span style={{ color: 'var(--accent-rose)' }}>*</span>}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        className={`select-field ${error ? 'input-error' : ''}`}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const lbl = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={val} value={val}>
              {lbl}
            </option>
          );
        })}
      </select>
      {error && <span className="input-error-msg">{error}</span>}
      {!error && helperText && <span className="input-helper">{helperText}</span>}
    </div>
  );
}
