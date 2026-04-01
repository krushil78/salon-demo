export function LuxurySection({ id, title, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-22 md:px-12 ${className}`}>
      {title ? <p className="mb-6 text-xs uppercase tracking-[0.3em] text-luxury-champagne">{title}</p> : null}
      {children}
    </section>
  );
}
