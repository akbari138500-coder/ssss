import { cn } from "@/lib/utils/cn";

interface ProsConsListProps {
    pros: string[];
    cons: string[];
    className?: string;
}

export function ProsConsList({ pros, cons, className }: ProsConsListProps) {
    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4", className)}>
            {/* Pros */}
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-[var(--color-success)] mb-3">
                    <span className="w-5 h-5 rounded-full bg-[var(--color-success)] bg-opacity-20 flex items-center justify-center text-xs">✓</span>
                    مزایا
                </h4>
                <ul className="space-y-2">
                    {pros.map((pro, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)] animate-[slide-up_0.3s_ease-out] leading-relaxed"
                            style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
                        >
                            <span className="text-[var(--color-success)] flex-shrink-0 mt-0.5">+</span>
                            {pro}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Cons */}
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-[var(--color-error)] mb-3">
                    <span className="w-5 h-5 rounded-full bg-[var(--color-error)] bg-opacity-20 flex items-center justify-center text-xs">✗</span>
                    معایب
                </h4>
                <ul className="space-y-2">
                    {cons.map((con, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)] animate-[slide-up_0.3s_ease-out] leading-relaxed"
                            style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
                        >
                            <span className="text-[var(--color-error)] flex-shrink-0 mt-0.5">−</span>
                            {con}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
