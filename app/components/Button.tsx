"use client";

import React from "react";

export type ButtonVariant = "primary" | "secondary" | "danger";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  className?: string;
};

// Tailwind classes centralizadas por variante para mantener consistencia visual
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary hover:bg-primary-dark active:bg-blue-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
  secondary:
    "bg-secondary hover:bg-secondary-dark active:bg-slate-500 text-slate-900 px-4 py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
  danger:
    "bg-danger hover:bg-danger-dark active:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
};

export default function Button({ variant = "primary", className = "", children, ...rest }: ButtonProps) {
  const classes = `${variantClasses[variant]} ${className}`.trim();
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
