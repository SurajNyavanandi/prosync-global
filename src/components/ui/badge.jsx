import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default: "border-brand-navy/15 bg-brand-navy/5 text-brand-navy",
        orange: "border-brand-orange/25 bg-brand-orange/10 text-brand-orange",
        neutral: "border-black/10 bg-slate-100 text-brand-text-muted",
        dark: "border-white/15 bg-white/10 text-white",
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

export { Badge, badgeVariants };
