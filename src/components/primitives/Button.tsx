import React from "react";
import { clsx } from "clsx";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500",
  secondary:
    "bg-white text-muted-900 border border-muted-200 hover:bg-muted-50 focus-visible:ring-primary-500",
  ghost:
    "bg-transparent text-muted-700 hover:bg-muted-100 focus-visible:ring-primary-500",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-xl px-3 py-1.5 text-sm font-medium shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-muted-50 disabled:opacity-60 disabled:cursor-not-allowed transition",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
