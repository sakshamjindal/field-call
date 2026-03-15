import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "white" | "outline-white";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const variants = {
  primary:
    "bg-accent2 text-white hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(42,143,84,0.35)] rounded-full",
  outline:
    "text-ink3 hover:text-ink border border-border rounded-full",
  ghost:
    "text-ink3 hover:text-ink",
  white:
    "bg-white text-accent hover:bg-white/90 hover:-translate-y-0.5 font-semibold rounded-full",
  "outline-white":
    "text-white/80 hover:text-white border border-white/30 hover:border-white/70 rounded-full",
};

const sizes = {
  sm: "px-5 py-2.5 text-[13px]",
  md: "px-7 py-3.5 text-[15px]",
  lg: "px-8 py-4 text-[15px]",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
