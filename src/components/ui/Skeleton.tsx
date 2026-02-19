import { cn } from "@/lib/utils/cn";

interface SkeletonProps {
    className?: string;
    variant?: "text" | "circular" | "rectangular";
}

export function Skeleton({ className, variant = "text" }: SkeletonProps) {
    return (
        <div
            className={cn(
                "animate-[shimmer_2s_infinite] bg-gradient-to-r from-[var(--color-bg-tertiary)] via-[var(--color-bg-card-hover)] to-[var(--color-bg-tertiary)] bg-[length:200%_100%]",
                variant === "circular" && "rounded-full",
                variant === "rectangular" && "rounded-[var(--radius-md)]",
                variant === "text" && "rounded-[var(--radius-sm)] h-4",
                className
            )}
        />
    );
}

export function ArticleCardSkeleton() {
    return (
        <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] overflow-hidden border border-[var(--color-border)]">
            <Skeleton variant="rectangular" className="h-48 w-full rounded-none" />
            <div className="p-5 space-y-3">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
                <div className="flex items-center gap-3 pt-2">
                    <Skeleton variant="circular" className="h-8 w-8" />
                    <Skeleton className="h-3 w-24" />
                </div>
            </div>
        </div>
    );
}
