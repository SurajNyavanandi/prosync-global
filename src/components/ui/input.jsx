import * as React from "react";
import { cn } from "../../lib/utils";

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-brand-text-dark placeholder:text-neutral-400 transition-colors focus-visible:outline-none focus-visible:border-brand-navy focus-visible:ring-1 focus-visible:ring-brand-navy/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
