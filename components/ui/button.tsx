import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vigia-teal focus-visible:ring-offset-2 focus-visible:ring-offset-vigia-bg disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-vigia-teal text-white shadow-lg shadow-vigia-teal/20 hover:bg-vigia-teal-hover hover:shadow-xl hover:shadow-vigia-teal/40 hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-white text-vigia-bg border border-vigia-bg/10 hover:bg-vigia-surface-soft hover:border-vigia-bg/20",
        outline:
          "border border-vigia-teal/30 text-vigia-teal bg-transparent hover:bg-vigia-teal/10 hover:border-vigia-teal/60",
        ghost:
          "text-white/80 hover:text-white hover:bg-white/5",
        dark:
          "bg-vigia-bg text-white hover:bg-vigia-bg-soft shadow-lg shadow-vigia-bg/30",
        link: "text-vigia-teal underline-offset-4 hover:underline px-0",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base sm:text-lg",
        xl: "h-16 px-10 text-lg sm:text-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
