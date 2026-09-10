import type { HTMLAttributes, ReactNode } from "react";

export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "cyan"
  | "neutral";

export type BadgeSize = "sm" | "md";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[#6366F1]/15 text-[#818CF8] border border-[#6366F1]/30",
  success: "bg-[#22C55E]/15 text-[#4ADE80] border border-[#22C55E]/30",
  warning: "bg-[#F59E0B]/15 text-[#FBBF24] border border-[#F59E0B]/30",
  danger: "bg-[#EF4444]/15 text-[#F87171] border border-[#EF4444]/30",
  info: "bg-[#06B6D4]/15 text-[#22D3EE] border border-[#06B6D4]/30",
  cyan: "bg-[#06B6D4]/15 text-[#22D3EE] border border-[#06B6D4]/30",
  neutral: "bg-[#172033] text-[#94A3B8] border border-[#263449]",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-2.5 py-1 text-xs",
};

export default function Badge({
  variant = "default",
  size = "md",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
