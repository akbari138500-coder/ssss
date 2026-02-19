import type { Metadata } from "next";
import { ArticleCard } from "@/components/content/ArticleCard";
import { Badge } from "@/components/ui/Badge";
import type { Post } from "@/types/post";

export const metadata: Metadata = {
    title: "اخبار تکنولوژی",
    description: "آخرین اخبار دنیای فناوری، نرم‌افزار و سخت‌افزار",
};

/* Demo data */
const posts: Post[] = Array.from({ length: 9 }, (_, i) => ({
    id: `news-${i}`,
    title: [
        "NVIDIA RTX 5090 رونمایی شد: دو برابر سریع‌تر از نسل قبل",
        "گوگل Gemini 3.0 را با قابلیت‌های چندوجهی معرفی کرد",
        "اپل Vision Pro 2 با وزن کمتر و قیمت مناسب‌تر",
        "لینوکس ۷.۰ با تغییرات بنیادین در هسته منتشر شد",
        "مایکروسافت Recall را با امنیت بالاتر بازگرداند",
        "سامسونگ Galaxy S26 Ultra معرفی شد",
        "AMD Ryzen 9 9950X3D رقیب قدرتمند اینتل",
        "اپل M4 Ultra با معماری ۳ نانومتری",
        "تسلا ربات اپتیموس Gen 3 را رونمایی کرد",
    ][i],
    slug: `news-${i}`,
    excerpt: "خلاصه خبر برای نمایش در لیست",
    content: "",
    cover_image: null,
    author_id: "1",
    category_id: "1",
    type: "news",
    status: "published",
    is_featured: false,
    is_breaking: i === 0,
    reading_time: 3 + i,
    view_count: Math.floor(Math.random() * 10000),
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    seo_title: null,
    seo_description: null,
    author: { id: "1", username: "admin", display_name: "سردبیر", avatar_url: null, bio: null, role: "admin", social_links: {}, created_at: "", updated_at: "" },
    category: { id: "1", name: "اخبار", slug: "news", description: null, icon: "📰", color: "#00d2ff", parent_id: null, sort_order: 0 },
}));

export default function NewsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-[var(--color-neon-blue)] to-[var(--color-accent-primary)]" />
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">اخبار تکنولوژی</h1>
                        <p className="text-sm text-[var(--color-text-muted)]">آخرین اخبار دنیای فناوری</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Badge variant="outline" color="#00d2ff">📰 همه</Badge>
                    <Badge variant="outline" color="#7b2ff7">🤖 AI</Badge>
                    <Badge variant="outline" color="#ff6b35">🖥️ سخت‌افزار</Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {posts.map((post) => (
                    <ArticleCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}
