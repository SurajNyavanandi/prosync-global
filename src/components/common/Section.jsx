/**
 * Reusable Section Wrapper Component
 * Provides consistent vertical rhythm, container width, and surface variants.
 */
export default function Section({
  children,
  variant = "light", // 'light' | 'surface' | 'navy' | 'navy-dark' | 'hero'
  id,
  className = "",
  containerClassName = "",
}) {
  const variants = {
    light: "bg-white text-brand-text-dark",
    surface: "bg-brand-gray-surface border-y border-black/5 text-brand-text-dark",
    navy: "bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-dark text-white",
    "navy-dark": "bg-gradient-to-b from-brand-navy-dark to-brand-navy text-white",
    hero: "relative overflow-hidden bg-gradient-to-b from-slate-50/90 via-white to-white border-b border-black/5 fintech-grid-bg",
  };

  return (
    <section
      id={id}
      className={`py-16 sm:py-20 px-5 sm:px-8 ${variants[variant] || variants.light} ${className}`}
    >
      <div className={`max-w-7xl mx-auto ${containerClassName}`}>{children}</div>
    </section>
  );
}
