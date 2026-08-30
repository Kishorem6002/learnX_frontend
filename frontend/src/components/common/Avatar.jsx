export default function Avatar({ src, alt = 'Avatar', size = 'md', fallback = 'U' }) {
  return (
    <div className={`avatar avatar-${size}`}>
      {src ? <img src={src} alt={alt} /> : <span>{fallback}</span>}
    </div>
  );
}
