import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/Badge";
import { ScoreRadial } from "./ScoreRadial";
import type { Tables } from "@/types/database.types";
import type { Post } from "@/types/post";

interface ReviewCardProps {
    post: Post;
    review: Tables<"reviews">;
    className?: string;
}

const AWARD_LABELS: Record<string, { label: string; color: string }> = {
    editors_choice: { label: "انتخاب سردبیر", color: "#fbbf24" },
    best_value: { label: "بهترین ارزش خرید", color: "#00f5a0" },
    recommended: { label: "پیشنهادی", color: "#00d2ff" },
};

export function ReviewCard({ post, review, className }: ReviewCardProps) {
    const award = review.award ? AWARD_LABELS[review.award] : null;
    const pros = (review.pros as string[]) || [];
    const cons = (review.cons as string[]) || [];

    return (
        <Link
            href={`/reviews/${post.slug}`}
            className={cn(
                "group block rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] overflow-hidden",
                "hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1",
                "transition-all duration-300",
                className
            )}
        >
            <div className="p-6">
                <div className="flex items-start gap-5">
                    {/* Score */}
                    <ScoreRadial score={review.overall_score} size={90} />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                        {award && (
                            <Badge variant="glow" color={award.color} className="mb-2">
                                🏆 {award.label}
                            </Badge>
                        )}
                        <h3 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors line-clamp-2">
                            {post.title}
                        </h3>
                        {review.verdict && (
                            <p className="text-sm text-[var(--color-text-muted)] mt-2 line-clamp-2">
                                {review.verdict}
                            </p>
                        )}
                    </div>
                </div>

                {/* Quick Pros/Cons */}
                <div className="mt-4 pt-4 border-t border-[var(--color-border)] grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        {pros.slice(0, 2).map((pro, i) => (
                            <p key={i} className="text-xs text-[var(--color-success)] line-clamp-1">+ {pro}</p>
                        ))}
                    </div>
                    <div className="space-y-1">
                        {cons.slice(0, 2).map((con, i) => (
                            <p key={i} className="text-xs text-[var(--color-error)] line-clamp-1">− {con}</p>
                        ))}
                    </div>
                </div>
            </div>
        </Link>
    );
}
