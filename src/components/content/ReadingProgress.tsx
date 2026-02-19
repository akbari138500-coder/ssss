"use client";

import { cn } from "@/lib/utils/cn";
import { useState, useEffect } from "react";

interface ReadingProgressProps {
    className?: string;
}

export function ReadingProgress({ className }: ReadingProgressProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (scrollHeight > 0) {
                setProgress((window.scrollY / scrollHeight) * 100);
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className={cn("fixed top-0 left-0 right-0 z-50 h-1", className)}>
            <div
                className="h-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] transition-all duration-150 ease-out shadow-[0_0_10px_var(--color-accent-glow)]"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
