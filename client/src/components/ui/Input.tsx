import type { InputHTMLAttributes } from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-[#F8FAFC]">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`w-full rounded-lg border border-[#263449] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none transition placeholder:text-[#94A3B8]/50 focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 ${className}`}
      />

      {error && (
        <p className="text-xs text-[#EF4444]">
          {error}
        </p>
      )}
    </div>
  );
}