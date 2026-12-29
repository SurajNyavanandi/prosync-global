import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "text-brand-text-light",
        orange: "text-brand-orange",
        neutral: "text-brand-text-muted",
        dark: "text-slate-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/* eslint-disable-next-line react-refresh/only-export-components */
export { Badge, badgeVariants };
