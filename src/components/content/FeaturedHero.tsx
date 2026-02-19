import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";
import type { Post } from "@/types/post";

interface FeaturedHeroProps {
    mainPost: Post;
    sidePosts: Post[];
}

export function FeaturedHero({ mainPost, sidePosts }: FeaturedHeroProps) {
    return (
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-10 md:mb-16">
            {/* Main Featured */}
            <Link
                href={`/news/${mainPost.slug}`}
                className="lg:col-span-3 group relative h-[380px] md:h-[480px] lg:h-[520px] rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)] overflow-hidden shadow-2xl"
            >
                {mainPost.cover_image ? (
                    <Image
                        src={mainPost.cover_image}
                        alt={mainPost.title}
                        fill
                        priority
                        className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[var(--color-accent-primary)] via-[var(--color-neon-purple)] to-[var(--color-neon-blue)]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 lg:p-10 space-y-3 md:space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                        {mainPost.is_breaking && (
                            <Badge variant="glow" color="#f72585" className="animate-pulse">⚡ خبر فوری</Badge>
                        )}
                        {mainPost.category && (
                            <Badge variant="solid" color={mainPost.category.color || "#6c5ce7"}>
                                {mainPost.category.name}
                            </Badge>
                        )}
                        <span className="text-[10px] md:text-xs text-white/60 bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
                            {mainPost.reading_time} دقیقه مطالعه
                        </span>
                    </div>
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-white leading-tight group-hover:text-[var(--color-accent-secondary)] transition-colors duration-300">
                        {mainPost.title}
                    </h2>
                    {mainPost.excerpt && (
                        <p className="hidden md:block text-sm lg:text-base text-gray-300 line-clamp-2 max-w-2xl font-medium">
                            {mainPost.excerpt}
                        </p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-white/70">
                        <div className="w-6 h-6 rounded-full bg-white/20 border border-white/20 flex items-center justify-center overflow-hidden">
                            {mainPost.author?.avatar_url ? (
                                <Image src={mainPost.author.avatar_url} alt="" width={24} height={24} />
                            ) : (
                                <span className="text-[10px] font-bold">{mainPost.author?.display_name?.[0]}</span>
                            )}
                        </div>
                        <span className="font-bold">{mainPost.author?.display_name}</span>
                    </div>
                </div>
            </Link>

            {/* Side Posts */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {sidePosts.slice(0, 3).map((post, idx) => (
                    <Link
                        key={post.slug}
                        href={`/news/${post.slug}`}
                        className={cn(
                            "group relative h-[180px] lg:h-[160px] rounded-[var(--radius-lg)] md:rounded-[var(--radius-xl)] overflow-hidden shadow-lg",
                            idx >= 2 && "hidden sm:block lg:block"
                        )}
                    >
                        {post.cover_image ? (
                            <Image
                                src={post.cover_image}
                                alt={post.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[var(--color-neon-purple)]/30 to-[var(--color-accent-primary)]/30" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                            {post.category && (
                                <Badge variant="solid" color={post.category.color || "#6c5ce7"} className="mb-2 text-[9px] py-0 px-1.5">
                                    {post.category.name}
                                </Badge>
                            )}
                            <h3 className="text-sm md:text-base font-bold text-white line-clamp-2 group-hover:text-[var(--color-accent-secondary)] transition-colors duration-300">
                                {post.title}
                            </h3>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
