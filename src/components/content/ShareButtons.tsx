"use client";

import { cn } from "@/lib/utils/cn";

interface ShareButtonsProps {
    title: string;
    url: string;
    className?: string;
}

const SHARE_BUTTONS = [
    {
        name: "Twitter",
        icon: "𝕏",
        getUrl: (title: string, url: string) =>
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
        color: "#000",
    },
    {
        name: "Telegram",
        icon: "✈",
        getUrl: (title: string, url: string) =>
            `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
        color: "#0088cc",
    },
    {
        name: "LinkedIn",
        icon: "in",
        getUrl: (_title: string, url: string) =>
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        color: "#0077b5",
    },
    {
        name: "WhatsApp",
        icon: "W",
        getUrl: (title: string, url: string) =>
            `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`,
        color: "#25d366",
    },
];

export function ShareButtons({ title, url, className }: ShareButtonsProps) {
    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(url);
        } catch { }
    };

    return (
        <div className={cn("flex items-center gap-2", className)}>
            <span className="text-xs text-[var(--color-text-muted)] font-medium">اشتراک:</span>
            {SHARE_BUTTONS.map((btn) => (
                <a
                    key={btn.name}
                    href={btn.getUrl(title, url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] flex items-center justify-center text-xs font-bold text-[var(--color-text-muted)] hover:text-white transition-all duration-200"
                    style={{ "--hover-bg": btn.color } as React.CSSProperties}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = btn.color)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "")}
                    aria-label={`Share on ${btn.name}`}
                >
                    {btn.icon}
                </a>
            ))}
            <button
                onClick={copyToClipboard}
                className="w-8 h-8 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] flex items-center justify-center text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)] transition-all duration-200"
                aria-label="Copy link"
            >
                🔗
            </button>
        </div>
    );
}
