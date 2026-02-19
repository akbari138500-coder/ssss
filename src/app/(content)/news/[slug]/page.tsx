import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Sidebar } from "@/components/layout/Sidebar";
import { CommentSection } from "@/components/interactive/CommentSection";
import { RelatedPosts } from "@/components/content/RelatedPosts";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import type { Post } from "@/types/post";

import { JsonLd } from "@/components/ui/JsonLd";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = [
        "unitree-humanoid-robots-2026",
        "google-ai-password-manager",
        "anthropic-pentagon-ai-dispute",
        "spacex-rocket-pollution-study",
        "aria-climate-early-warning",
        "galaxy-s26-ultra-review",
        "nodejs-ai-market-analyzer",
        "intel-core-ultra-3-rumors",
        "apple-smart-glasses-leaks",
    ];

    return slugs.map((slug) => ({
        slug,
    }));
}

/* Demo Post Generator */
const getDemoPost = (slug: string): Post => {
    const isUnitree = slug.includes("unitree");
    const isGoogle = slug.includes("google");
    const isSpaceX = slug.includes("spacex");

    return {
        id: "1",
        title: isUnitree
            ? "غول رباتیک چین وارد میدان شد: فروش ۲۰,۰۰۰ ربات انسان‌نما در یک سال"
            : isGoogle
                ? "چالش جدید گوگل برای هکرها: مدیریت خودکار گذرواژه‌ها با هوش مصنوعی"
                : isSpaceX
                    ? "باران فلز در جو: آلودگی ناشی از ورود مجدد موشک‌های اسپیس‌ایکس"
                    : "بررسی تخصصی تکنولوژی‌های نوظهور در سال ۲۰۲۶",
        slug,
        excerpt: "در این مقاله به بررسی دقیق قابلیت‌های جدید و تأثیرات این تکنولوژی بر زندگی روزمره می‌پردازیم.",
        content: `
            <p>تکنولوژی در سال ۲۰۲۶ با سرعتی فراتر از انتظار در حال تغییر جهان است. آنچه امروز شاهد آن هستیم، تنها نوک کوه یخ از تحولاتی است که در دهه‌های آینده رخ خواهد داد.</p>
            <h2>بررسی ابعاد مختلف این خبر</h2>
            <p>یکی از مهم‌ترین جنبه‌های این تحول، نحوه تعامل ما با ماشین‌ها و سیستم‌های هوشمند است. از ربات‌های انسان‌نما که در خیابان‌ها دیده می‌شوند تا هوش مصنوعی که امنیت ما را در فضای دیجیتال تضمین می‌کند.</p>
            <blockquote>آینده دیگر دور نیست؛ آینده همین امروز در دستان ماست.</blockquote>
            <p>کارشناسان معتقدند که ادغام این فناوری‌ها در زیرساخت‌های شهری، می‌تواند بهره‌وری را تا ۳۰۰ درصد افزایش دهد. اما در عین حال، چالش‌های اخلاقی و زیست‌محیطی جدیدی را نیز پیش روی ما قرار می‌دهد.</p>
            <h3>تأثیر بر اقتصاد جهانی</h3>
            <p>بازارهای مالی به شدت تحت تأثیر این دستاوردها قرار گرفته‌اند. شرکت‌های پیشرو در این حوزه شاهد رشد سهام بی‌سابقه‌ای بوده‌اند و پیش‌بینی می‌شود که تا پایان سال، سرمایه در گردش این بخش به تریلیون‌ها دلار برسد.</p>
        `,
        cover_image: isUnitree
            ? "https://images.unsplash.com/photo-1485827404703-89b55fcc595e"
            : isGoogle
                ? "https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
                : isSpaceX
                    ? "https://images.unsplash.com/photo-1451187580459-43490279c0fa"
                    : "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
        author_id: "1",
        category_id: "2",
        type: "article",
        status: "published",
        is_featured: true,
        is_breaking: false,
        reading_time: 8,
        view_count: 15400,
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
            bio: "علاقه‌مند به تکنولوژی و هوش مصنوعی با بیش از ۱۰ سال سابقه در دنیای آی‌تی.",
            role: "admin",
            social_links: {},
            created_at: "",
            updated_at: "",
        },
        category: {
            id: "2",
            name: "تکنولوژی",
            slug: "tech",
            description: null,
            icon: "🚀",
            color: "#7b2ff7",
            parent_id: null,
            sort_order: 1,
        },
    };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getDemoPost(slug);

    if (!post) return {};

    return {
        title: post.title,
        description: post.excerpt || undefined,
        alternates: {
            canonical: `/news/${post.slug}`,
        },
        openGraph: {
            title: post.title,
            description: post.excerpt || undefined,
            url: `/news/${post.slug}`,
            type: "article",
            publishedTime: (post.published_at as string) || undefined,
            authors: [post.author?.display_name || "TechPulse"],
            images: [
                {
                    url: (post.cover_image as string) || "/og-article.png",
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt || undefined,
            images: [(post.cover_image as string) || "/og-article.png"],
        },
    };
}

export default async function ArticlePage({ params }: Props) {
    const { slug } = await params;
    const post = getDemoPost(slug);

    if (!post) notFound();

    const jsonLdData = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": post.title,
        "description": post.excerpt,
        "image": post.cover_image ? [`https://techpulse.ir${post.cover_image}`] : ["https://techpulse.ir/og-article.png"],
        "datePublished": post.published_at,
        "dateModified": post.updated_at,
        "author": [{
            "@type": "Person",
            "name": post.author?.display_name,
            "url": `https://techpulse.ir/authors/${post.author?.username}`
        }]
    };

    return (
        <div className="max-w-7xl mx-auto px-[var(--spacing-container)] py-8">
            <JsonLd data={jsonLdData} />
            <Breadcrumb
                items={[
                    { label: "خانه", href: "/" },
                    { label: post.category?.name || "اخبار", href: `/categories/${post.category?.slug}` },
                    { label: post.title, href: "#" },
                ]}
            />

            <div className="mt-8">
                {/* Main Content */}
                <article className="min-w-0">
                    {/* Header */}
                    <div className="space-y-6 mb-10">
                        <div className="flex items-center gap-3">
                            {post.category && (
                                <Badge variant="solid" color={post.category.color || "#6c5ce7"} className="px-4 py-1">
                                    {post.category.icon} {post.category.name}
                                </Badge>
                            )}
                            <span className="text-sm text-[var(--color-text-muted)]">
                                {new Date(post.published_at!).toLocaleDateString("fa-IR")}
                            </span>
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-extrabold text-[var(--color-text-primary)] leading-[1.3]">
                            {post.title}
                        </h1>
                        <p className="text-xl text-[var(--color-text-secondary)] leading-relaxed font-medium">
                            {post.excerpt}
                        </p>

                        {/* Author & Meta */}
                        <div className="flex items-center justify-between py-6 border-y border-[var(--color-border)]">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] flex items-center justify-center text-white text-xl font-bold shadow-xl">
                                    {post.author?.display_name?.[0]}
                                </div>
                                <div>
                                    <div className="font-bold text-[var(--color-text-primary)]">{post.author?.display_name}</div>
                                    <div className="text-xs text-[var(--color-text-muted)]">{post.author?.role === "admin" ? "سردبیر کل" : "نویسنده"}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-[var(--color-text-muted)] group">
                                <span className="flex items-center gap-2">🕒 {post.reading_time} دقیقه مطالعه</span>
                                <span className="flex items-center gap-2">👁 {post.view_count.toLocaleString()} بازدید</span>
                            </div>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="relative aspect-video rounded-[var(--radius-xl)] overflow-hidden mb-12 shadow-2xl glass-card">
                        {post.cover_image ? (
                            <Image src={post.cover_image} alt={post.title} fill className="object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[var(--color-accent-primary)] via-[var(--color-neon-purple)] to-[var(--color-neon-blue)] flex items-center justify-center">
                                <svg className="w-24 h-24 text-white/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                    <circle cx="8.5" cy="8.5" r="1.5" />
                                    <polyline points="21 15 16 10 5 21" />
                                </svg>
                            </div>
                        )}
                    </div>

                    {/* Content Body */}
                    <div
                        className="prose prose-invert prose-lg max-w-none mb-16 prose-headings:text-[var(--color-accent-secondary)] prose-blockquote:border-l-[var(--color-accent-primary)] prose-a:text-[var(--color-neon-blue)]"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Reactions & Share Placeholder */}
                    <div className="flex items-center gap-4 mb-16 py-8 border-t border-[var(--color-border)]">
                        <span className="font-bold text-[var(--color-text-primary)]">ارسال واکنش:</span>
                        <div className="flex gap-3">
                            {["🔥", "👏", "🤯", "❤️"].map(emoji => (
                                <button key={emoji} className="w-12 h-12 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-accent-primary)] flex items-center justify-center text-xl transition-all hover:scale-110">
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Related Posts in content area */}
                    <div className="mb-16">
                        <RelatedPosts categoryId={post.category_id!} excludeId={post.id} />
                    </div>

                    {/* Comments */}
                    <CommentSection postId={post.id} />
                </article>
            </div>
        </div>
    );
}
