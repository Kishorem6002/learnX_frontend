export default function PageContainer({ children, className = '' }) {
  return <main className={`page-content-container ${className}`}>{children}</main>;
}
