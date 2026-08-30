export default function Card({
  children,
  className = '',
  variant = 'default', // 'default' | 'glass' | 'elevated' | 'bordered'
  interactive = false,
  padding = 'default', // 'none' | 'sm' | 'default' | 'lg'
  onClick,
  style = {},
  ...props
}) {
  const paddingClass = {
    none: 'card-p-none',
    sm: 'card-p-sm',
    default: 'card-p-md',
    lg: 'card-p-lg',
  }[padding] || 'card-p-md';

  return (
    <div
      onClick={onClick}
      className={`app-card app-card-${variant} ${paddingClass} ${interactive ? 'app-card-interactive' : ''} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}
