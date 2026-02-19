"use client";

import { cn } from "@/lib/utils/cn";
import { useState } from "react";

interface ReactionBarProps {
    postId: string;
    initialCounts?: Record<string, number>;
    className?: string;
}

const REACTIONS = [
    { type: "like", emoji: "👍", label: "پسندیدم" },
    { type: "love", emoji: "❤️", label: "عاشقشم" },
    { type: "fire", emoji: "🔥", label: "داغ!" },
    { type: "clap", emoji: "👏", label: "عالی" },
];

export function ReactionBar({ postId, initialCounts = {}, className }: ReactionBarProps) {
    const [counts, setCounts] = useState(initialCounts);
    const [userReactions, setUserReactions] = useState<Set<string>>(new Set());

    const toggle = (type: string) => {
        const newReactions = new Set(userReactions);
        const newCounts = { ...counts };

        if (newReactions.has(type)) {
            newReactions.delete(type);
            newCounts[type] = Math.max(0, (newCounts[type] || 0) - 1);
        } else {
            newReactions.add(type);
            newCounts[type] = (newCounts[type] || 0) + 1;
        }

        setUserReactions(newReactions);
        setCounts(newCounts);
    };

    return (
        <div className={cn("flex items-center gap-2 flex-wrap", className)}>
            {REACTIONS.map((r) => (
                <button
                    key={r.type}
                    onClick={() => toggle(r.type)}
                    className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-full)] text-sm border transition-all duration-200",
                        userReactions.has(r.type)
                            ? "bg-[var(--color-accent-primary)]/10 border-[var(--color-accent-primary)]/30 scale-105"
                            : "bg-[var(--color-bg-tertiary)] border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                    )}
                    title={r.label}
                >
                    <span className={cn("transition-transform duration-200", userReactions.has(r.type) && "scale-125")}>
                        {r.emoji}
                    </span>
                    {(counts[r.type] || 0) > 0 && (
                        <span className="text-xs text-[var(--color-text-muted)] font-medium">
                            {counts[r.type]}
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
}
