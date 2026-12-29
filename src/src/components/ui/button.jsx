import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs font-semibold font-heading transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default: "bg-brand-navy text-white hover:bg-brand-slate",
        navy: "bg-brand-navy text-white hover:bg-brand-slate",
        accent: "bg-brand-orange text-white hover:bg-brand-orange-hover",
        secondary: "bg-white text-brand-navy border border-black/15 hover:border-brand-navy/40 hover:bg-slate-50",
        outline: "border border-brand-navy/20 bg-transparent text-brand-navy hover:bg-brand-gray-surface",
        ghost: "text-brand-navy hover:bg-brand-gray-surface",
        link: "text-brand-navy underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

/* eslint-disable-next-line react-refresh/only-export-components */
export { Button, buttonVariants };
