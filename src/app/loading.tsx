export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6">
            <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-[var(--color-bg-tertiary)]" />
                <div className="absolute inset-0 rounded-full border-4 border-t-[var(--color-accent-primary)] animate-spin" />
                <div className="absolute inset-0 rounded-full border-4 border-r-[var(--color-neon-blue)] opacity-50 animate-pulse" />
            </div>
            <div className="space-y-2 text-center">
                <p className="text-xl font-bold gradient-text animate-pulse">
                    TechPulse
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                    در حال بارگذاری محتوای جدید...
                </p>
            </div>
        </div>
    );
}
