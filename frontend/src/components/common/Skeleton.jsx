export default function Skeleton({
  variant = 'text', // 'text' | 'circular' | 'rectangular' | 'card'
  width,
  height,
  className = '',
  style = {},
  count = 1,
}) {
  const items = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`skeleton skeleton-${variant} ${className}`}
      style={{
        width: width || (variant === 'circular' ? height || '40px' : '100%'),
        height: height || (variant === 'text' ? '1rem' : variant === 'circular' ? width || '40px' : '120px'),
        ...style,
      }}
      aria-hidden="true"
    />
  ));

  return count === 1 ? items[0] : <div className="skeleton-group">{items}</div>;
}
