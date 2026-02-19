import type { Metadata } from "next";
import { ReviewCard } from "@/components/review/ReviewCard";
import type { Post } from "@/types/post";
import type { Tables } from "@/types/database.types";

export const metadata: Metadata = {
    title: "بررسی‌های تخصصی",
    description: "بررسی دقیق و تخصصی محصولات تکنولوژی",
};

const demoReviews: { post: Post; review: Tables<"reviews"> }[] = [
    {
        post: {
            id: "r1", title: "بررسی Samsung Galaxy S26 Ultra", slug: "galaxy-s26-ultra", excerpt: "پرچمدار جدید سامسونگ با دوربین ۲۰۰ مگاپیکسلی", content: "", cover_image: null,
            author_id: "1", category_id: "4", type: "review", status: "published", is_featured: false, is_breaking: false, reading_time: 15, view_count: 8700,
            published_at: new Date().toISOString(), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), seo_title: null, seo_description: null,
            author: { id: "1", username: "admin", display_name: "سردبیر", avatar_url: null, bio: null, role: "admin", social_links: {}, created_at: "", updated_at: "" },
        },
        review: { id: "rv1", post_id: "r1", product_id: null, overall_score: 8.7, verdict: "بهترین پرچمدار اندرویدی سال", pros: ["دوربین فوق‌العاده", "عمر باتری عالی", "S Pen بهبودیافته"], cons: ["قیمت بالا", "تغییرات ظاهری کم"], award: "editors_choice" },
    },
    {
        post: {
            id: "r2", title: "بررسی MacBook Pro M4 Max", slug: "macbook-pro-m4-max", excerpt: "قدرتمندترین لپ‌تاپ اپل تاکنون", content: "", cover_image: null,
            author_id: "1", category_id: "4", type: "review", status: "published", is_featured: false, is_breaking: false, reading_time: 18, view_count: 12300,
            published_at: new Date().toISOString(), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), seo_title: null, seo_description: null,
            author: { id: "1", username: "admin", display_name: "سردبیر", avatar_url: null, bio: null, role: "admin", social_links: {}, created_at: "", updated_at: "" },
        },
        review: { id: "rv2", post_id: "r2", product_id: null, overall_score: 9.2, verdict: "بهترین لپ‌تاپ برای حرفه‌ای‌ها", pros: ["عملکرد باورنکردنی", "نمایشگر XDR", "عمر باتری ۲۲ ساعته"], cons: ["قیمت خیلی بالا", "عدم پشتیبانی تاچ‌اسکرین"], award: "best_value" },
    },
    {
        post: {
            id: "r3", title: "بررسی Sony WH-1000XM6", slug: "sony-wh-1000xm6", excerpt: "بهترین هدفون نویزکنسلینگ", content: "", cover_image: null,
            author_id: "1", category_id: "4", type: "review", status: "published", is_featured: false, is_breaking: false, reading_time: 10, view_count: 6200,
            published_at: new Date().toISOString(), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), seo_title: null, seo_description: null,
            author: { id: "1", username: "admin", display_name: "سردبیر", avatar_url: null, bio: null, role: "admin", social_links: {}, created_at: "", updated_at: "" },
        },
        review: { id: "rv3", post_id: "r3", product_id: null, overall_score: 8.4, verdict: "پادشاه نویزکنسلینگ", pros: ["نویزکنسلینگ برتر", "کیفیت صوت استثنایی"], cons: ["طراحی تکراری", "کیف حمل بزرگ"], award: "recommended" },
    },
];

export default function ReviewsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-[var(--color-neon-pink)] to-[var(--color-accent-primary)]" />
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">بررسی‌های تخصصی</h1>
                    <p className="text-sm text-[var(--color-text-muted)]">بررسی دقیق و تخصصی محصولات تکنولوژی</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
                {demoReviews.map(({ post, review }) => (
                    <ReviewCard key={post.id} post={post} review={review} />
                ))}
            </div>
        </div>
    );
}
