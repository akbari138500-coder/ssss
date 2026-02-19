import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center space-y-6 max-w-md">
                <div className="relative">
                    <span className="text-[120px] font-bold gradient-text leading-none">404</span>
                    <div className="absolute inset-0 bg-[var(--color-accent-primary)]/10 blur-3xl rounded-full" />
                </div>
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                    صفحه پیدا نشد
                </h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                    صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.
                </p>
                <Link href="/">
                    <Button>بازگشت به صفحه اصلی</Button>
                </Link>
            </div>
        </div>
    );
}
