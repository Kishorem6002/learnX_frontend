export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  icon: Icon,
  className = '',
}) {
  return (
    <span className={`badge badge-${variant} badge-${size} ${className}`}>
      {Icon && <Icon size={size === 'sm' ? 12 : 14} className="badge-icon" />}
      {children}
    </span>
  );
}
