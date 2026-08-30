export default function ResponsiveContainer({
  children,
  maxWidth = '1400px',
  className = '',
  style = {},
}) {
  return (
    <div
      className={`responsive-container ${className}`}
      style={{ maxWidth, margin: '0 auto', width: '100%', ...style }}
    >
      {children}
    </div>
  );
}
