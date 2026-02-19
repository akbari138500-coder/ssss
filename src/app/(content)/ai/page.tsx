import type { Metadata } from "next";
import { AIToolCard } from "@/components/ai/AIToolCard";
import type { Tables } from "@/types/database.types";

export const metadata: Metadata = {
    title: "هوش مصنوعی",
    description: "آخرین اخبار و ابزارهای هوش مصنوعی",
};

const demoTools: Tables<"ai_tools">[] = [
    { id: "1", name: "ChatGPT", slug: "chatgpt", description: "چت‌بات پیشرفته OpenAI مبتنی بر GPT-5", logo_url: null, website_url: "https://chat.openai.com", category: "chatbot", pricing_model: "freemium", features: [], api_available: true, rating: 9.2, post_id: null },
    { id: "2", name: "Midjourney", slug: "midjourney", description: "تولید تصاویر هنری با هوش مصنوعی", logo_url: null, website_url: "https://midjourney.com", category: "image_gen", pricing_model: "paid", features: [], api_available: false, rating: 9.0, post_id: null },
    { id: "3", name: "GitHub Copilot", slug: "github-copilot", description: "دستیار کدنویسی مبتنی بر AI", logo_url: null, website_url: "https://github.com/features/copilot", category: "code", pricing_model: "paid", features: [], api_available: true, rating: 8.8, post_id: null },
    { id: "4", name: "Claude", slug: "claude", description: "دستیار هوشمند Anthropic", logo_url: null, website_url: "https://claude.ai", category: "chatbot", pricing_model: "freemium", features: [], api_available: true, rating: 9.1, post_id: null },
    { id: "5", name: "Suno AI", slug: "suno-ai", description: "ساخت موسیقی با هوش مصنوعی", logo_url: null, website_url: "https://suno.ai", category: "audio", pricing_model: "freemium", features: [], api_available: false, rating: 8.5, post_id: null },
    { id: "6", name: "Sora", slug: "sora", description: "تولید ویدیو با هوش مصنوعی OpenAI", logo_url: null, website_url: "https://openai.com/sora", category: "video", pricing_model: "paid", features: [], api_available: true, rating: 9.3, post_id: null },
];

export default function AIPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-[var(--color-neon-purple)] to-[var(--color-accent-primary)]" />
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">هوش مصنوعی</h1>
                    <p className="text-sm text-[var(--color-text-muted)]">ابزارها، اخبار و مقالات حوزه AI</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demoTools.map((tool) => (
                    <AIToolCard key={tool.id} tool={tool} />
                ))}
            </div>
        </div>
    );
}
