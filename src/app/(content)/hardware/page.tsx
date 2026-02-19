import type { Metadata } from "next";
import { ArticleCard } from "@/components/content/ArticleCard";
import type { Post } from "@/types/post";

export const metadata: Metadata = {
    title: "سخت‌افزار",
    description: "اخبار، معرفی و مقایسه سخت‌افزاری",
};

const hwPosts: Post[] = [
    "NVIDIA RTX 5090 Ti: پرچمدار جدید گیمینگ",
    "مقایسه Ryzen 9 9950X3D vs Core Ultra 9 285K",
    "بررسی کامل MacBook Pro M4 Max",
    "بهترین SSD‌های ۲۰۲۶ برای گیمرها",
    "ASUS ROG Ally 2: کنسول دستی نسل جدید",
    "مانیتور Dell UltraSharp ۸K: آینده نمایشگرها",
].map((title, i) => ({
    id: `hw-${i}`,
    title,
    slug: `hardware-${i}`,
    excerpt: "خلاصه مقاله سخت‌افزاری",
    content: "",
    cover_image: null,
    author_id: "1",
    category_id: "3",
    type: "article" as const,
    status: "published" as const,
    is_featured: false,
    is_breaking: false,
    reading_time: 8 + i,
    view_count: 3000 + i * 500,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    seo_title: null,
    seo_description: null,
    author: { id: "1", username: "admin", display_name: "سردبیر", avatar_url: null, bio: null, role: "admin" as const, social_links: {}, created_at: "", updated_at: "" },
    category: { id: "3", name: "سخت‌افزار", slug: "hardware", description: null, icon: "🖥️", color: "#ff6b35", parent_id: null, sort_order: 2 },
}));

export default function HardwarePage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-[var(--color-neon-orange)] to-[var(--color-accent-primary)]" />
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">سخت‌افزار</h1>
                    <p className="text-sm text-[var(--color-text-muted)]">اخبار، معرفی و مقایسه سخت‌افزاری</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {hwPosts.map((post) => (
                    <ArticleCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}
