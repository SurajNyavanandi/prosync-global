import * as React from "react";
import { cn } from "../../lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[140px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-brand-text-dark placeholder:text-neutral-400 transition-colors focus-visible:outline-none focus-visible:border-brand-navy focus-visible:ring-1 focus-visible:ring-brand-navy/15 disabled:cursor-not-allowed disabled:opacity-50 resize-y",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
