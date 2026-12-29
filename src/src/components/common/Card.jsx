/**
 * Reusable Modern Card Component
 * Supports light, surface, glass, and navy variants with subtle shadows and hover transitions.
 */
export default function Card({
  children,
  variant = "default", // 'default' | 'surface' | 'glass' | 'navy'
  hover = true,
  className = "",
}) {
  const variants = {
    default: "bg-white border border-black/8 shadow-xs",
    surface: "bg-brand-gray-card border border-black/6 shadow-2xs",
    glass: "glass-card-light shadow-sm",
    navy: "bg-gradient-to-br from-brand-navy to-brand-navy-card text-white border border-white/10 shadow-xl",
  };

  const hoverStyles = hover
    ? "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-brand-orange/40"
    : "";

  return (
    <div
      className={`rounded-2xl p-6 sm:p-7 ${variants[variant] || variants.default} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
