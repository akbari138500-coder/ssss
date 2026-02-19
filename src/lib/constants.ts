export const SITE_NAME = "TechPulse";
export const SITE_DESCRIPTION =
    "پلتفرم پیشرو اخبار تکنولوژی، هوش مصنوعی و بررسی سخت‌افزار";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const CATEGORIES = [
    { name: "اخبار", slug: "news", icon: "📰", color: "#00d2ff" },
    { name: "هوش مصنوعی", slug: "ai", icon: "🤖", color: "#7b2ff7" },
    { name: "سخت‌افزار", slug: "hardware", icon: "🖥️", color: "#ff6b35" },
    { name: "بررسی", slug: "reviews", icon: "🔬", color: "#f72585" },
    { name: "آموزش", slug: "tutorials", icon: "📚", color: "#00f5a0" },
] as const;

export const NAV_LINKS = [
    { label: "خانه", href: "/" },
    { label: "اخبار", href: "/news" },
    { label: "هوش مصنوعی", href: "/ai" },
    { label: "سخت‌افزار", href: "/hardware" },
    { label: "بررسی‌ها", href: "/reviews" },
    { label: "آموزش‌ها", href: "/tutorials" },
    { label: "فایل‌های اشتراکی", href: "/files" },
] as const;

export const ITEMS_PER_PAGE = 12;
