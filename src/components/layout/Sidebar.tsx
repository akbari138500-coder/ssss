import { Badge } from "@/components/ui/Badge";
import { CATEGORIES } from "@/lib/constants";
import Link from "next/link";

/* Demo trending posts for static rendering */
const trendingPosts = [
    { title: "GPT-5 رسماً معرفی شد: انقلابی در هوش مصنوعی", slug: "gpt-5-released", views: "۱۲.۵K" },
    { title: "بررسی RTX 5090: قدرتمندترین کارت گرافیک", slug: "rtx-5090-review", views: "۸.۲K" },
    { title: "اپل M4 Ultra: معماری جدید چیپ‌ها", slug: "apple-m4-ultra", views: "۶.۷K" },
    { title: "بهترین لپ‌تاپ‌های ۲۰۲۶ برای برنامه‌نویسان", slug: "best-laptops-2026", views: "۵.۱K" },
];

const popularTags = [
    { name: "هوش مصنوعی", slug: "ai", color: "#7b2ff7" },
    { name: "GPU", slug: "gpu", color: "#ff6b35" },
    { name: "اپل", slug: "apple", color: "#a0a0b8" },
    { name: "امنیت", slug: "security", color: "#f72585" },
    { name: "اندروید", slug: "android", color: "#00f5a0" },
    { name: "لینوکس", slug: "linux", color: "#fbbf24" },
    { name: "ری‌اکت", slug: "react", color: "#00d2ff" },
    { name: "کلاود", slug: "cloud", color: "#6c5ce7" },
];

export function Sidebar() {
    return (
        <aside className="w-full lg:w-80 space-y-8 lg:sticky lg:top-24 lg:self-start">
            {/* Trending */}
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5 space-y-4">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-5 rounded-full bg-gradient-to-b from-[var(--color-neon-pink)] to-[var(--color-accent-primary)]" />
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider">
                        🔥 پرطرفدار
                    </h3>
                </div>
                <div className="space-y-3">
                    {trendingPosts.map((post, i) => (
                        <Link
                            key={post.slug}
                            href={`/news/${post.slug}`}
                            className="flex items-start gap-3 group"
                        >
                            <span className="flex-shrink-0 w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--color-bg-tertiary)] flex items-center justify-center text-xs font-bold text-[var(--color-text-muted)] group-hover:bg-[var(--color-accent-primary)] group-hover:text-white transition-all duration-200">
                                {i + 1}
                            </span>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors line-clamp-2 leading-snug">
                                    {post.title}
                                </p>
                                <span className="text-xs text-[var(--color-text-muted)] mt-0.5">
                                    {post.views} بازدید
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Categories */}
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5 space-y-4">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider">
                    دسته‌بندی‌ها
                </h3>
                <div className="space-y-1.5">
                    {CATEGORIES.map((cat) => (
                        <Link
                            key={cat.slug}
                            href={`/categories/${cat.slug}`}
                            className="flex items-center gap-3 px-3 py-2 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-tertiary)] transition-all duration-200 group"
                        >
                            <span className="text-lg">{cat.icon}</span>
                            <span className="text-sm text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors">
                                {cat.name}
                            </span>
                            <div
                                className="ml-auto w-2 h-2 rounded-full opacity-60"
                                style={{ backgroundColor: cat.color }}
                            />
                        </Link>
                    ))}
                </div>
            </div>

            {/* Tags */}
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-5 space-y-4">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-wider">
                    تگ‌های محبوب
                </h3>
                <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag) => (
                        <Link key={tag.slug} href={`/tags/${tag.slug}`}>
                            <Badge variant="outline" color={tag.color}>
                                {tag.name}
                            </Badge>
                        </Link>
                    ))}
                </div>
            </div>
        </aside>
    );
}
