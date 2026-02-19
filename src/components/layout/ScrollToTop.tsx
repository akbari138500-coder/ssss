"use client";

import { useState, useEffect } from "react";

export function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 500);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!visible) return null;

    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[var(--color-accent-primary)] text-white shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-glow-lg)] hover:scale-110 transition-all duration-300 flex items-center justify-center animate-[fade-in_0.3s_ease-out]"
            aria-label="Scroll to top"
        >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 15l-6-6-6 6" />
            </svg>
        </button>
    );
}
