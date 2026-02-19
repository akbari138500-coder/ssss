import { cn } from "@/lib/utils/cn";

interface Spec {
    label: string;
    value: string;
    highlighted?: boolean;
}

interface SpecsTableProps {
    specs: Spec[];
    title?: string;
    className?: string;
}

export function SpecsTable({ specs, title, className }: SpecsTableProps) {
    return (
        <div className={cn("rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border)] overflow-hidden", className)}>
            {title && (
                <div className="px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                    <h4 className="text-sm font-bold text-[var(--color-text-primary)]">{title}</h4>
                </div>
            )}
            <div className="divide-y divide-[var(--color-border)]">
                {specs.map((spec, i) => (
                    <div
                        key={i}
                        className={cn(
                            "flex items-center justify-between px-5 py-3 text-sm",
                            spec.highlighted && "bg-[var(--color-accent-primary)]/5"
                        )}
                    >
                        <span className="text-[var(--color-text-muted)]">{spec.label}</span>
                        <span className={cn(
                            "font-medium",
                            spec.highlighted
                                ? "text-[var(--color-accent-primary)]"
                                : "text-[var(--color-text-primary)]"
                        )}>
                            {spec.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
