import * as React from "react";

type Variant = "default" | "secondary" | "outline" | "soft";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  default: "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground",
  secondary: "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground",
  outline: "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold text-foreground",
  soft: "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold border-orange-200 bg-orange-50 text-solar-orange",
};

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  const cls = `${VARIANT_CLASSES[variant]} ${className}`.trim();
  return <div className={cls} {...props} />;
}

export default Badge;
