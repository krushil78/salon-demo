export function GlowRing({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 rounded-full border border-luxury-gold/30 shadow-glow ${className}`}
      aria-hidden
    />
  );
}
