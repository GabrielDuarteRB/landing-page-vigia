import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-vigia-teal/30 bg-vigia-teal/10 text-vigia-teal",
        secondary:
          "border-white/15 bg-white/5 text-white/80",
        success:
          "border-vigia-ok/30 bg-vigia-ok/10 text-vigia-ok",
        warning:
          "border-vigia-slow/30 bg-vigia-slow/10 text-vigia-slow",
        destructive:
          "border-vigia-down/30 bg-vigia-down/10 text-vigia-down",
        outline: "border-vigia-bg/15 text-vigia-bg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
