import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs font-bold font-heading transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-95 select-none",
  {
    variants: {
      variant: {
        default: "bg-brand-orange text-white shadow-md shadow-brand-orange/20 hover:bg-brand-orange-hover",
        navy: "bg-brand-navy text-white shadow-md shadow-brand-navy/15 hover:bg-brand-orange",
        secondary: "bg-white text-brand-navy border border-black/10 shadow-xs hover:bg-slate-50",
        outline: "border border-brand-navy/25 bg-transparent text-brand-navy hover:bg-brand-navy/5",
        ghost: "text-brand-navy hover:bg-brand-navy/5",
        link: "text-brand-navy underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2.5",
        sm: "h-8 px-4 text-xs",
        lg: "h-11 px-7 text-sm",
        icon: "h-9 w-9",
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

export { Button, buttonVariants };
