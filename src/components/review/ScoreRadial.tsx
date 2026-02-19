"use client";

import { cn } from "@/lib/utils/cn";
import { useEffect, useState, useRef } from "react";

interface ScoreRadialProps {
    score: number;
    maxScore?: number;
    size?: number;
    label?: string;
    className?: string;
}

export function ScoreRadial({ score, maxScore = 10, size = 120, label, className }: ScoreRadialProps) {
    const [animatedScore, setAnimatedScore] = useState(0);
    const circumference = 2 * Math.PI * 42;
    const percentage = (animatedScore / maxScore) * 100;
    const offset = circumference - (percentage / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 8) return "#00f5a0";
        if (s >= 6) return "#fbbf24";
        if (s >= 4) return "#ff6b35";
        return "#f72585";
    };

    useEffect(() => {
        const timer = setTimeout(() => setAnimatedScore(score), 200);
        return () => clearTimeout(timer);
    }, [score]);

    return (
        <div className={cn("flex flex-col items-center gap-2", className)}>
            <div className="relative" style={{ width: size, height: size }}>
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                    {/* Background circle */}
                    <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="var(--color-bg-tertiary)"
                        strokeWidth="6"
                    />
                    {/* Score arc */}
                    <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke={getColor(score)}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="transition-all duration-1000 ease-out"
                        style={{ filter: `drop-shadow(0 0 6px ${getColor(score)}80)` }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                        className="text-2xl font-bold"
                        style={{ color: getColor(score) }}
                    >
                        {score.toFixed(1)}
                    </span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">از {maxScore}</span>
                </div>
            </div>
            {label && (
                <span className="text-xs font-medium text-[var(--color-text-secondary)]">{label}</span>
            )}
        </div>
    );
}
