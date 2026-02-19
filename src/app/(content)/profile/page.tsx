"use client";

import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useEffect } from "react";
import Image from "next/image";

export default function ProfilePage() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push("/login");
        }
    }, [user, router]);

    if (!user) return null;

    const handleLogout = () => {
        logout();
        router.push("/");
    };

    return (
        <div className="max-w-4xl mx-auto px-[var(--spacing-container)] py-12 md:py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                {/* Profile Header */}
                <div className="glass border border-[var(--color-border-accent)] rounded-[var(--radius-2xl)] p-8 md:p-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent-primary)]/10 rounded-full blur-[100px] -mr-32 -mt-32" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        {/* Avatar */}
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] p-1 shadow-[var(--shadow-glow)]">
                                <div className="w-full h-full rounded-full bg-[var(--color-bg-card)] flex items-center justify-center overflow-hidden">
                                    {user.avatar_url ? (
                                        <Image src={user.avatar_url} alt={user.display_name || ""} width={128} height={128} className="object-cover" />
                                    ) : (
                                        <span className="text-4xl font-black text-[var(--color-accent-primary)]">
                                            {user.display_name?.[0] || "U"}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] flex items-center justify-center text-xs hover:bg-[var(--color-accent-primary)] hover:text-white transition-all">
                                📷
                            </button>
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-right space-y-2">
                            <h1 className="text-3xl font-black text-[var(--color-text-primary)]">
                                {user.display_name || "کاربر خوش‌آمدید"}
                            </h1>
                            <p className="text-[var(--color-text-muted)] font-medium">
                                {user.phone || "شماره ثبت نشده"}
                            </p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-4">
                                <span className="px-3 py-1 rounded-full bg-[var(--color-neon-green)]/10 border border-[var(--color-neon-green)]/20 text-[var(--color-neon-green)] text-xs font-bold">
                                    حساب تایید شده
                                </span>
                                <span className="px-3 py-1 rounded-full bg-[var(--color-accent-primary)]/10 border border-[var(--color-accent-primary)]/20 text-[var(--color-accent-primary)] text-xs font-bold">
                                    اشتراک ویژه فعال
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3">
                            <Button variant="outline" size="md">ویرایش پروفایل</Button>
                            <Button variant="outline" size="md" onClick={handleLogout} className="border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white">خروج از حساب</Button>
                        </div>
                    </div>
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: "مطالب ذخیره شده", value: "۱۲", icon: "🔖" },
                        { label: "دیدگاه‌ها", value: "۴", icon: "💬" },
                        { label: "فایل‌های آپلود شده", value: "۲", icon: "📁" },
                    ].map((stat, i) => (
                        <div key={i} className="glass p-6 rounded-[var(--radius-xl)] text-center space-y-2">
                            <span className="text-2xl">{stat.icon}</span>
                            <p className="text-2xl font-black gradient-text">{stat.value}</p>
                            <p className="text-xs text-[var(--color-text-muted)] font-bold">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Placeholder Tabs */}
                <div className="space-y-6 pt-8">
                    <div className="flex items-center gap-6 border-b border-[var(--color-border)] pb-4 overflow-x-auto no-scrollbar">
                        {["فعالیت‌های اخیر", "تنظیمات", "خبرنامه‌ها"].map((tab, i) => (
                            <button key={i} className={cn(
                                "text-sm font-bold whitespace-nowrap transition-colors pb-4 -mb-4 border-b-2",
                                i === 0 ? "text-[var(--color-accent-primary)] border-[var(--color-accent-primary)]" : "text-[var(--color-text-muted)] border-transparent hover:text-[var(--color-text-primary)]"
                            )}>
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="min-h-[200px] flex items-center justify-center text-[var(--color-text-muted)] text-sm italic glass rounded-[var(--radius-xl)] p-12">
                        هنوز فعالیتی ثبت نشده است. گشت و گذار در دنیای تکنولوژی را شروع کنید!
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

// Utility class for cn
function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
