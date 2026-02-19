import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/Badge";
import type { Tables } from "@/types/database.types";

interface AIToolCardProps {
    tool: Tables<"ai_tools">;
    className?: string;
}

const PRICING_LABELS: Record<string, { label: string; color: string }> = {
    free: { label: "رایگان", color: "#00f5a0" },
    freemium: { label: "فریمیوم", color: "#00d2ff" },
    paid: { label: "پولی", color: "#fbbf24" },
    enterprise: { label: "سازمانی", color: "#f72585" },
};

const CATEGORY_ICONS: Record<string, string> = {
    chatbot: "💬",
    image_gen: "🎨",
    code: "💻",
    audio: "🎵",
    video: "🎥",
};

export function AIToolCard({ tool, className }: AIToolCardProps) {
    const pricing = tool.pricing_model ? PRICING_LABELS[tool.pricing_model] : null;
    const categoryIcon = tool.category ? CATEGORY_ICONS[tool.category] || "🤖" : "🤖";

    return (
        <Link
            href={`/ai/tools/${tool.slug}`}
            className={cn(
                "group block rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5",
                "hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1",
                "transition-all duration-300",
                className
            )}
        >
            <div className="flex items-start gap-4">
                {/* Logo */}
                <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-card-hover)] border border-[var(--color-border)] flex items-center justify-center text-2xl flex-shrink-0">
                    {tool.logo_url ? (
                        <img src={tool.logo_url} alt={tool.name} className="w-8 h-8 rounded" />
                    ) : (
                        categoryIcon
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors">
                            {tool.name}
                        </h3>
                        {tool.api_available && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] font-medium">
                                API
                            </span>
                        )}
                    </div>

                    {tool.description && (
                        <p className="text-xs text-[var(--color-text-muted)] line-clamp-2 mb-3">
                            {tool.description}
                        </p>
                    )}

                    <div className="flex items-center gap-2">
                        {pricing && (
                            <Badge variant="outline" color={pricing.color}>
                                {pricing.label}
                            </Badge>
                        )}
                        {tool.rating && (
                            <span className="text-xs text-[var(--color-warning)]">
                                ★ {tool.rating.toFixed(1)}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
