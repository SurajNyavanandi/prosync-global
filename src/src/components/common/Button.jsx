import { Link } from "react-router-dom";

/**
 * Standardized Institutional Button Component
 * Supports React Router `to`, external `href`, or `onClick`.
 */
export default function Button({
  children,
  variant = "primary", // 'primary' | 'navy' | 'secondary' | 'outline' | 'white'
  size = "md", // 'sm' | 'md' | 'lg'
  icon: Icon,
  iconPosition = "right",
  to,
  href,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold font-heading rounded-full transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed select-none whitespace-nowrap";

  const variants = {
    primary:
      "bg-brand-navy hover:bg-brand-slate text-white",
    navy:
      "bg-brand-navy hover:bg-brand-slate text-white",
    secondary:
      "bg-white hover:bg-brand-gray-surface text-brand-navy border border-black/15",
    outline:
      "bg-transparent hover:bg-brand-gray-surface text-brand-navy border border-black/20",
    white:
      "bg-white hover:bg-slate-100 text-brand-navy",
  };

  const sizes = {
    sm: "px-5 py-2 text-xs gap-1.5",
    md: "px-6 py-2.5 text-xs gap-2",
    lg: "px-7 py-3.5 text-sm gap-2.5",
  };

  const combinedStyles = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedStyles} onClick={onClick} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedStyles} onClick={onClick} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
      {...props}
    >
      {content}
    </button>
  );
}
