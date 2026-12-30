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
    surface: "bg-brand-gray-surface border-y border-black/6 text-brand-text-dark",
    navy: "bg-brand-navy text-white",
    "navy-dark": "bg-brand-navy text-white",
    hero: "bg-brand-gray-surface border-b border-black/6",
  };

  return (
    <section
      id={id}
      className={`py-12 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 ${variants[variant] || variants.light} ${className}`}
    >
      <div className={`max-w-7xl mx-auto ${containerClassName}`}>{children}</div>
    </section>
  );
}
