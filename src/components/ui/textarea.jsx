import * as React from "react";
import { cn } from "../../lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-xl border border-neutral-200/90 bg-white px-4 py-3 text-base sm:text-sm text-brand-text-dark placeholder:text-neutral-400 shadow-[0_1px_2px_rgba(11,31,51,0.04)] transition-all focus-visible:outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-navy/15 focus-visible:shadow-[0_2px_8px_rgba(11,31,51,0.08)] disabled:cursor-not-allowed disabled:opacity-50 resize-y",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
