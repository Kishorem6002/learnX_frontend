import Loader from './Loader';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  loading = false,
  type = 'button',
  fullWidth = false,
  className = '',
  icon: Icon,
  iconPosition = 'left',
  'aria-label': ariaLabel,
  ...props
}) {
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 20 : 16;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full-width' : ''} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="btn-spinner" aria-hidden="true">
          <Loader size={iconSize} />
        </span>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon size={iconSize} className="btn-icon-left" />}
          {children && <span>{children}</span>}
          {Icon && iconPosition === 'right' && <Icon size={iconSize} className="btn-icon-right" />}
        </>
      )}
    </button>
  );
}
