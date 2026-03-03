/**
 * Reusable glassmorphism card — mirrors Flutter's BackdropFilter glass containers.
 */
export default function GlassCard({ children, className = '', hover = false, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`glass-card ${hover ? 'glass-card-hover cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
