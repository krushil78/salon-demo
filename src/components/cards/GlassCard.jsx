export function GlassCard({ children, className = '' }) {
  return (
    <article className={`glass rounded-3xl p-8 shadow-glass-depth ${className}`}>
      {children}
    </article>
  );
}
