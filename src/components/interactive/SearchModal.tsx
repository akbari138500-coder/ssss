"use client";

import { cn } from "@/lib/utils/cn";
import { useSearchStore } from "@/stores/searchStore";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useRef } from "react";

export function SearchModal() {
    const { isOpen, query, closeSearch, setQuery } = useSearchStore();
    const debouncedQuery = useDebounce(query, 300);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = "hidden";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    if (!isOpen) return null;

    /* Demo results */
    const results = debouncedQuery.length > 1
        ? [
            { type: "خبر", title: `نتیجه جستجو برای "${debouncedQuery}"`, slug: "result-1" },
            { type: "بررسی", title: `بررسی مرتبط با "${debouncedQuery}"`, slug: "result-2" },
            { type: "آموزش", title: `آموزش "${debouncedQuery}"`, slug: "result-3" },
        ]
        : [];

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeSearch} />
            <div className="relative z-10 w-full max-w-2xl mx-4 rounded-[var(--radius-xl)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] shadow-2xl animate-[scale-in_0.2s_ease-out] overflow-hidden">
                {/* Input */}
                <div className="flex items-center gap-3 px-5 border-b border-[var(--color-border)]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="جستجو در مقالات، بررسی‌ها، ابزارها..."
                        className="flex-1 py-4 bg-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none text-base"
                    />
                    <kbd
                        onClick={closeSearch}
                        className="cursor-pointer px-2 py-1 rounded text-xs bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                    >
                        ESC
                    </kbd>
                </div>

                {/* Results */}
                {results.length > 0 && (
                    <div className="max-h-80 overflow-y-auto p-2">
                        {results.map((result, i) => (
                            <button
                                key={i}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-[var(--radius-md)] text-left hover:bg-[var(--color-bg-tertiary)] transition-colors group"
                                onClick={closeSearch}
                            >
                                <span className="text-xs px-2 py-0.5 rounded bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-secondary)] font-medium">
                                    {result.type}
                                </span>
                                <span className="text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors">
                                    {result.title}
                                </span>
                            </button>
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {debouncedQuery.length > 1 && results.length === 0 && (
                    <div className="p-8 text-center">
                        <p className="text-sm text-[var(--color-text-muted)]">نتیجه‌ای یافت نشد.</p>
                    </div>
                )}

                {/* Hint */}
                {!debouncedQuery && (
                    <div className="p-6 text-center space-y-2">
                        <p className="text-xs text-[var(--color-text-muted)]">
                            عبارت مورد نظر خود را تایپ کنید
                        </p>
                        <div className="flex items-center justify-center gap-2 text-xs text-[var(--color-text-muted)]">
                            <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-tertiary)] border border-[var(--color-border)]">↑↓</kbd>
                            <span>ناوبری</span>
                            <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-tertiary)] border border-[var(--color-border)]">↵</kbd>
                            <span>انتخاب</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
