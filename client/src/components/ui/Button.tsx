import type { ButtonHTMLAttributes } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

export default function Button({
  children,
  loading,
  variant = "primary",
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[#6366F1] text-white hover:bg-[#4F46E5] shadow-xs shadow-[#6366F1]/20",
    secondary:
      "bg-[#172033] text-[#F8FAFC] border border-[#263449] hover:bg-[#1e293b] hover:border-[#384c68]",
    danger:
      "bg-[#EF4444] text-white hover:bg-[#DC2626] shadow-xs shadow-[#EF4444]/20",
    ghost:
      "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#172033]",
  };

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}