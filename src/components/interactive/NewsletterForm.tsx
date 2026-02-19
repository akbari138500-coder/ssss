"use client";

import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

interface NewsletterFormProps {
    variant?: "inline" | "card";
    className?: string;
}

export function NewsletterForm({ variant = "card", className }: NewsletterFormProps) {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setStatus("loading");
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1000));
        setStatus("success");
        setEmail("");
        setTimeout(() => setStatus("idle"), 3000);
    };

    if (variant === "inline") {
        return (
            <form onSubmit={handleSubmit} className={cn("flex gap-2", className)}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ایمیل شما"
                    className="flex-1 px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)]"
                />
                <Button type="submit" isLoading={status === "loading"} size="md">
                    {status === "success" ? "✓ ثبت شد!" : "عضویت"}
                </Button>
            </form>
        );
    }

    return (
        <div className={cn(
            "relative rounded-[var(--radius-xl)] overflow-hidden",
            "bg-gradient-to-br from-[var(--color-accent-primary)]/10 via-[var(--color-bg-card)] to-[var(--color-neon-blue)]/10",
            "border border-[var(--color-border-accent)] p-8",
            className
        )}>
            {/* Decorative glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--color-accent-primary)]/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[var(--color-neon-blue)]/20 rounded-full blur-3xl" />

            <div className="relative z-10 text-center space-y-4 max-w-md mx-auto">
                <div className="text-3xl">📬</div>
                <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                    خبرنامه TechPulse
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                    هر هفته بهترین اخبار تکنولوژی، تازه‌ترین بررسی‌ها و معرفی ابزارهای AI مستقیم در ایمیل شما.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col xs:flex-row gap-3">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        dir="ltr"
                        className="flex-1 px-4 py-3 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[var(--shadow-glow)] transition-all"
                    />
                    <Button type="submit" isLoading={status === "loading"} size="lg" className="w-full xs:w-auto min-w-[120px]">
                        {status === "success" ? "✓ عضو شدید!" : "عضویت رایگان"}
                    </Button>
                </form>
                <p className="text-xs text-[var(--color-text-muted)]">
                    بدون اسپم. هر زمان میتوانید لغو عضویت کنید.
                </p>
            </div>
        </div>
    );
}
