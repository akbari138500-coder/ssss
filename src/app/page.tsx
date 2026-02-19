import { ArticleCard } from "@/components/content/ArticleCard";
import { FeaturedHero } from "@/components/content/FeaturedHero";
import { Sidebar } from "@/components/layout/Sidebar";
import { NewsletterForm } from "@/components/interactive/NewsletterForm";
import { Badge } from "@/components/ui/Badge";
import { CATEGORIES } from "@/lib/constants";
import Link from "next/link";
import type { Post } from "@/types/post";

/* ─── Demo Data ─── */
const demoPost = (overrides: Partial<Post> = {}): Post => ({
    id: crypto.randomUUID?.() || Math.random().toString(),
    title: "عنوان مقاله نمونه",
    slug: "demo-article",
    excerpt: "خلاصه مقاله نمونه برای نمایش در صفحه اصلی",
    content: "",
    cover_image: null,
    author_id: "1",
    category_id: "1",
    type: "news",
    status: "published",
    is_featured: false,
    is_breaking: false,
    reading_time: 5,
    view_count: 1200,
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    seo_title: null,
    seo_description: null,
    author: {
        id: "1",
        username: "admin",
        display_name: "سردبیر TechPulse",
        avatar_url: null,
        bio: null,
        role: "admin",
        social_links: {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    category: {
        id: "1",
        name: "اخبار",
        slug: "news",
        description: null,
        icon: "📰",
        color: "#00d2ff",
        parent_id: null,
        sort_order: 0,
    },
    ...overrides,
});

const featuredMain = demoPost({
    title: "غول رباتیک چین وارد میدان شد: فروش ۲۰,۰۰۰ ربات انسان‌نما در یک سال",
    slug: "unitree-humanoid-robots-2026",
    excerpt: "شرکت Unitree اعلام کرد که با افزایش تقاضا در بازارهای جهانی، تولید انبوه ربات‌های انسان‌نمای خود را به ۲۰ هزار واحد در سال رسانده است.",
    cover_image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070",
    is_breaking: true,
    is_featured: true,
    reading_time: 6,
    view_count: 58200,
    category: { id: "3", name: "سخت‌افزار", slug: "hardware", description: null, icon: "🖥️", color: "#ff6b35", parent_id: null, sort_order: 2 },
});

const featuredSide = [
    demoPost({
        title: "چالش جدید گوگل برای هکرها: مدیریت خودکار گذرواژه‌ها با هوش مصنوعی",
        slug: "google-ai-password-manager",
        cover_image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070",
        category: { id: "2", name: "هوش مصنوعی", slug: "ai", description: null, icon: "🤖", color: "#7b2ff7", parent_id: null, sort_order: 1 },
        reading_time: 5,
        view_count: 31400,
    }),
    demoPost({
        title: "جنجال آنتروپیک و پنتاگون: محدودیت‌های استفاده نظامی از مدل کلود",
        slug: "anthropic-pentagon-ai-dispute",
        cover_image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070",
        category: { id: "2", name: "هوش مصنوعی", slug: "ai", description: null, icon: "🤖", color: "#7b2ff7", parent_id: null, sort_order: 1 },
        reading_time: 7,
        view_count: 22100,
    }),
    demoPost({
        title: "باران فلز در جو: آلودگی ناشی از ورود مجدد موشک‌های اسپیس‌ایکس",
        slug: "spacex-rocket-pollution-study",
        cover_image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2070",
        category: { id: "1", name: "اخبار", slug: "news", description: null, icon: "📰", color: "#00d2ff", parent_id: null, sort_order: 0 },
        reading_time: 6,
        view_count: 19500,
    }),
    demoPost({
        title: "بودجه ۸۱ میلیون پوندی برای سیستم هشدار زودهنگام اقلیمی ARIA",
        slug: "aria-climate-early-warning",
        cover_image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070",
        category: { id: "1", name: "اخبار", slug: "news", description: null, icon: "📰", color: "#00d2ff", parent_id: null, sort_order: 0 },
        reading_time: 8,
        view_count: 12800,
    }),
];

const latestPosts = [
    demoPost({
        title: "بررسی سامسونگ گلکسی S26 Ultra: پادشاه جدید عکاسی در شب",
        slug: "galaxy-s26-ultra-review",
        cover_image: "https://images.unsplash.com/photo-1610945415295-d9bcaaf6b480?q=80&w=2070",
        category: { id: "4", name: "بررسی", slug: "reviews", description: null, icon: "🔬", color: "#f72585", parent_id: null, sort_order: 3 },
        reading_time: 12,
        view_count: 45700,
    }),
    demoPost({
        title: "چگونه با نود جی‌اس و هوش مصنوعی یک تحلیلگر بازار بسازیم؟",
        slug: "nodejs-ai-market-analyzer",
        cover_image: "https://images.unsplash.com/photo-1551288049-bbda48658a7d?q=80&w=2070",
        category: { id: "5", name: "آموزش", slug: "tutorials", description: null, icon: "📚", color: "#00f5a0", parent_id: null, sort_order: 4 },
        reading_time: 15,
        view_count: 8900,
    }),
    demoPost({
        title: "آیا اینتل با پردازنده‌های سری Ultra 3 ورق را برخواهد گرداند؟",
        slug: "intel-core-ultra-3-rumors",
        cover_image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=2070",
        category: { id: "3", name: "سخت‌افزار", slug: "hardware", description: null, icon: "🖥️", color: "#ff6b35", parent_id: null, sort_order: 2 },
        reading_time: 5,
        view_count: 13200,
    }),
    demoPost({
        title: "اپل در تدارک عینک‌های هوشمند: جایگزینی برای آیفون در ۲۰۲۷؟",
        slug: "apple-smart-glasses-leaks",
        cover_image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2070",
        category: { id: "1", name: "اخبار", slug: "news", description: null, icon: "📰", color: "#00d2ff", parent_id: null, sort_order: 0 },
        reading_time: 4,
        view_count: 28400,
    }),
];

import { JsonLd } from "@/components/ui/JsonLd";

export default function HomePage() {
    const orgJsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "TechPulse",
        "url": "https://techpulse.ir",
        "logo": "https://techpulse.ir/logo.png",
        "sameAs": [
            "https://twitter.com/techpulse_ir",
            "https://instagram.com/techpulse_ir"
        ]
    };

    return (
        <div className="max-w-7xl mx-auto px-[var(--spacing-container)]">
            <JsonLd data={orgJsonLd} />

            {/* Semantic SEO H1 (visually hidden) */}
            <h1 className="sr-only">TechPulse — آخرین اخبار تکنولوژی، هوش مصنوعی و بررسی حرفه‌ای سخت‌افزار</h1>

            {/* Hero */}
            <section className="pt-8">
                <FeaturedHero mainPost={featuredMain} sidePosts={featuredSide} />
            </section>

            {/* Categories quick links */}
            <section className="flex items-center gap-3 flex-wrap mb-10">
                {CATEGORIES.map((cat) => (
                    <Link key={cat.slug} href={`/categories/${cat.slug}`}>
                        <Badge variant="outline" color={cat.color} className="hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer">
                            {cat.icon} {cat.name}
                        </Badge>
                    </Link>
                ))}
            </section>

            {/* Main Content + Sidebar */}
            <div className="flex flex-col lg:flex-row gap-8 mb-16">
                {/* Articles Grid */}
                <section className="flex-1 space-y-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                            <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-[var(--color-accent-primary)] to-[var(--color-neon-blue)]" />
                            آخرین مطالب
                        </h2>
                        <Link
                            href="/news"
                            className="text-sm text-[var(--color-accent-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
                        >
                            مشاهده همه ←
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {latestPosts.map((post) => (
                            <ArticleCard key={post.slug} post={post} />
                        ))}
                    </div>
                </section>

                {/* Sidebar */}
                <Sidebar />
            </div>

            {/* Newsletter */}
            <section className="mb-16">
                <NewsletterForm />
            </section>
        </div>
    );
}
