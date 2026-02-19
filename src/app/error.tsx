"use client";

import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center space-y-6 max-w-md">
                <div className="text-6xl">⚠️</div>
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                    خطایی رخ داد
                </h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                    متأسفانه مشکلی پیش آمده است. لطفاً دوباره تلاش کنید.
                </p>
                <div className="flex items-center justify-center gap-3">
                    <Button onClick={reset}>تلاش مجدد</Button>
                    <Link href="/">
                        <Button variant="secondary">بازگشت به خانه</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
