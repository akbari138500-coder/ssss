"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/Badge";
import type { Post } from "@/types/post";
import { motion } from "framer-motion";

interface ArticleCardProps {
    post: Post;
    variant?: "default" | "horizontal" | "compact";
    className?: string;
    index?: number;
}

export function ArticleCard({ post, variant = "default", className, index = 0 }: ArticleCardProps) {
    const categoryColor = post.category?.color || "#6c5ce7";

    const cardContent = (
        <>
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
                {post.cover_image ? (
                    <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[var(--color-accent-primary)] via-[var(--color-neon-purple)] to-[var(--color-neon-blue)] group-hover:scale-110 transition-transform duration-700" />
                )}
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                    {post.is_breaking && (
                        <Badge variant="glow" color="var(--color-error)">
                            ⚡ فوری
                        </Badge>
                    )}
                    {post.category && (
                        <Badge variant="solid" color={categoryColor}>
                            {post.category.name}
                        </Badge>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
                <h3 className="text-base font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors leading-snug line-clamp-2">
                    {post.title}
                </h3>
                {post.excerpt && (
                    <p className="text-sm text-[var(--color-text-muted)] line-clamp-2 leading-relaxed">
                        {post.excerpt}
                    </p>
                )}
                <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] flex items-center justify-center text-white text-[10px] font-bold shadow-lg">
                            {post.author?.display_name?.[0] || "T"}
                        </div>
                        <span className="text-xs text-[var(--color-text-muted)] font-medium">
                            {post.author?.display_name || "TechPulse"}
                        </span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-[var(--color-text-muted)]">
                        <span className="flex items-center gap-1">🕒 {post.reading_time} دقیقه</span>
                        <span className="flex items-center gap-1">👁 {post.view_count.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </>
    );

    if (variant === "horizontal") {
        return (
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
            >
                <Link
                    href={`/news/${post.slug}`}
                    className={cn(
                        "group flex flex-col xs:flex-row gap-4 p-4 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 glass-card",
                        className
                    )}
                >
                    <div className="relative w-full xs:w-32 h-44 xs:h-24 flex-shrink-0 rounded-[var(--radius-lg)] overflow-hidden">
                        {post.cover_image ? (
                            <Image
                                src={post.cover_image}
                                alt={post.title}
                                fill
                                sizes="(max-width: 480px) 100vw, 128px"
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-neon-blue)]" />
                        )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center gap-2 xs:gap-1.5">
                        {post.category && (
                            <Badge variant="solid" color={categoryColor} className="w-fit text-[10px] py-0 px-2">
                                {post.category.name}
                            </Badge>
                        )}
                        <h3 className="text-base xs:text-sm font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors line-clamp-2 leading-snug">
                            {post.title}
                        </h3>
                        <div className="flex items-center gap-3 text-[10px] text-[var(--color-text-muted)] mt-1 xs:mt-0.5">
                            <span className="flex items-center gap-1">🕒 {post.reading_time} دقیقه</span>
                            <span>{post.published_at ? new Date(post.published_at).toLocaleDateString("fa-IR") : ""}</span>
                        </div>
                    </div>
                </Link>
            </motion.div>
        );
    }

    if (variant === "compact") {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
            >
                <Link
                    href={`/news/${post.slug}`}
                    className={cn(
                        "group flex items-center gap-3 py-3 border-b border-[var(--color-border)] last:border-0 hover:px-3 hover:bg-[var(--color-bg-tertiary)] hover:rounded-[var(--radius-md)] hover:border-transparent transition-all duration-300",
                        className
                    )}
                >
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 neon-glow" style={{ backgroundColor: categoryColor }} />
                    <p className="text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-secondary)] transition-colors line-clamp-1 flex-1 font-medium">
                        {post.title}
                    </p>
                    <span className="text-[10px] text-[var(--color-text-muted)] flex-shrink-0">
                        {post.reading_time} دقیقه
                    </span>
                </Link>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Link
                href={`/news/${post.slug}`}
                className={cn(
                    "group block rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] overflow-hidden glass-card",
                    "hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-glow)] transition-all duration-300",
                    className
                )}
            >
                {cardContent}
            </Link>
        </motion.div>
    );
}
