"use client";

import { cn } from "@/lib/utils/cn";
import { useState } from "react";

interface BookmarkButtonProps {
    postId: string;
    initialBookmarked?: boolean;
    className?: string;
}

export function BookmarkButton({ postId, initialBookmarked = false, className }: BookmarkButtonProps) {
    const [bookmarked, setBookmarked] = useState(initialBookmarked);

    return (
        <button
            onClick={() => setBookmarked(!bookmarked)}
            className={cn(
                "p-2 rounded-[var(--radius-md)] transition-all duration-200",
                bookmarked
                    ? "text-[var(--color-accent-primary)] bg-[var(--color-accent-primary)]/10"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]",
                className
            )}
            aria-label={bookmarked ? "Remove bookmark" : "Bookmark"}
        >
            <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={bookmarked ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className={cn("transition-transform duration-200", bookmarked && "scale-110")}
            >
                <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
        </button>
    );
}
