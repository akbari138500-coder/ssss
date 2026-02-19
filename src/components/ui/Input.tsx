"use client";

import { cn } from "@/lib/utils/cn";
import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, icon, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                            {icon}
                        </span>
                    )}
                    <input
                        ref={ref}
                        id={inputId}
                        className={cn(
                            "w-full px-4 py-2.5 rounded-[var(--radius-md)]",
                            "bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)]",
                            "border border-[var(--color-border)]",
                            "placeholder:text-[var(--color-text-muted)]",
                            "focus:outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[var(--shadow-glow)]",
                            "transition-all duration-200",
                            icon && "pr-10",
                            error && "border-[var(--color-error)]",
                            className
                        )}
                        {...props}
                    />
                </div>
                {error && (
                    <p className="mt-1 text-xs text-[var(--color-error)]">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";
export { Input };
