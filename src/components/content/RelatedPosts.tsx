import { ArticleCard } from "./ArticleCard";
import type { Post } from "@/types/post";

interface RelatedPostsProps {
    categoryId: string;
    excludeId: string;
}

export function RelatedPosts({ categoryId, excludeId }: RelatedPostsProps) {
    // Demo related posts
    const relatedPosts: Post[] = [
        {
            id: "related-1",
            title: "آینده پردازش ابری با استفاده از هوش مصنوعی",
            slug: "future-of-cloud-computing-ai",
            excerpt: "چگونه مدل‌های هوشمند زیرساخت‌های ابری را تغییر می‌دهند؟",
            content: "",
            cover_image: null,
            author_id: "1",
            category_id: categoryId,
            type: "article",
            status: "published",
            is_featured: false,
            is_breaking: false,
            reading_time: 5,
            view_count: 5400,
            published_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            seo_title: null,
            seo_description: null,
            category: { id: categoryId, name: "هوش مصنوعی", slug: "ai", description: null, icon: "🤖", color: "#7b2ff7", parent_id: null, sort_order: 0 },
        },
        {
            id: "related-2",
            title: "تأثیرات اقتصادی مدل‌های زبانی بزرگ بر بازار کار",
            slug: "economic-impact-of-llm",
            excerpt: "بررسی ابعاد اقتصادی ورود هوش مصنوعی به صنایع مختلف.",
            content: "",
            cover_image: null,
            author_id: "1",
            category_id: categoryId,
            type: "article",
            status: "published",
            is_featured: false,
            is_breaking: false,
            reading_time: 7,
            view_count: 3200,
            published_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            seo_title: null,
            seo_description: null,
            category: { id: categoryId, name: "هوش مصنوعی", slug: "ai", description: null, icon: "🤖", color: "#7b2ff7", parent_id: null, sort_order: 0 },
        },
    ];

    return (
        <section className="space-y-6">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-[var(--color-accent-primary)] to-[var(--color-neon-blue)]" />
                مطالب مرتبط
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((post, idx) => (
                    <ArticleCard key={post.id} post={post} variant="default" index={idx} />
                ))}
            </div>
        </section>
    );
}
