import { cn } from "@/lib/utils/cn";

type Variant = "solid" | "outline" | "glow";

interface BadgeProps {
    children: React.ReactNode;
    variant?: Variant;
    color?: string;
    className?: string;
}

const variantBase: Record<Variant, string> = {
    solid: "text-white",
    outline: "bg-transparent border",
    glow: "text-white shadow-lg",
};

export function Badge({ children, variant = "solid", color, className }: BadgeProps) {
    const fallbackColor = "var(--color-accent-primary)";
    const c = color || fallbackColor;

    const dynamicStyle: React.CSSProperties =
        variant === "solid"
            ? { backgroundColor: c }
            : variant === "outline"
                ? { borderColor: c, color: c }
                : { backgroundColor: c, boxShadow: `0 0 12px ${c}55` };

    return (
        <span
            className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-full)] text-xs font-semibold tracking-wide uppercase",
                "transition-all duration-200",
                variantBase[variant],
                className
            )}
            style={dynamicStyle}
        >
            {children}
        </span>
    );
}
