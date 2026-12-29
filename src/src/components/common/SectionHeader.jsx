import { Reveal } from "./Motion";

/**
 * Standardized SectionHeader component
 * Enforces unified typography hierarchy across all sections
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  dark = false,
  action,
  className = "",
  titleClassName = "",
  subtitleClassName = "",
}) {
  return (
    <div
      className={`flex flex-col ${
        centered
          ? "items-center text-center max-w-2xl mx-auto"
          : action
          ? "lg:flex-row lg:items-end justify-between gap-6"
          : "max-w-2xl"
      } ${className}`}
    >
      <div className={`space-y-3 ${centered ? "text-center" : "text-left"}`}>
        {eyebrow && (
          <Reveal delay={40}>
            <span
              className={`text-xs font-medium tracking-[0.08em] uppercase block ${
                dark ? "text-slate-300" : "text-brand-text-light"
              }`}
            >
              {eyebrow}
            </span>
          </Reveal>
        )}

        {title && (
          <Reveal delay={80}>
            <h2
              className={`text-3xl sm:text-4xl lg:text-[2.625rem] font-semibold tracking-[-0.03em] font-heading leading-[1.12] [text-wrap:balance] ${
                dark ? "text-white" : "text-brand-navy"
              } ${titleClassName}`}
            >
              {title}
            </h2>
          </Reveal>
        )}

        {subtitle && (
          <Reveal delay={120}>
            <p
              className={`text-base sm:text-[1.0625rem] font-normal font-body leading-[1.65] pt-0.5 ${
                dark ? "text-slate-300" : "text-brand-text-muted"
              } ${subtitleClassName}`}
            >
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>

      {action && !centered && (
        <Reveal delay={160} className="shrink-0 pt-2 lg:pt-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
