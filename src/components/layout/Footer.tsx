import Link from "next/link";
import { SITE_NAME, NAV_LINKS, CATEGORIES } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <div className="max-w-7xl mx-auto px-[var(--spacing-container)] py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-[var(--radius-md)] bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] flex items-center justify-center shadow-[var(--shadow-glow)]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold font-[var(--font-display)] gradient-text">
                                {SITE_NAME}
                            </span>
                        </Link>
                        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                            پلتفرم پیشرو اخبار تکنولوژی، هوش مصنوعی و بررسی تخصصی سخت‌افزار.
                            همیشه یک قدم جلوتر.
                        </p>
                        {/* Social */}
                        <div className="flex gap-3">
                            {["twitter", "telegram", "github", "youtube"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-9 h-9 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)] transition-all duration-200"
                                    aria-label={social}
                                >
                                    <span className="text-xs uppercase font-bold">{social[0]}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">
                            ناوبری
                        </h3>
                        <ul className="space-y-2.5">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent-secondary)] transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">
                            دسته‌بندی‌ها
                        </h3>
                        <ul className="space-y-2.5">
                            {CATEGORIES.map((cat) => (
                                <li key={cat.slug}>
                                    <Link
                                        href={`/categories/${cat.slug}`}
                                        className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent-secondary)] transition-colors duration-200"
                                    >
                                        <span>{cat.icon}</span>
                                        {cat.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">
                            خبرنامه
                        </h3>
                        <p className="text-sm text-[var(--color-text-muted)] mb-4">
                            آخرین اخبار و بررسی‌ها را مستقیم در ایمیل‌تان دریافت کنید.
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="ایمیل شما"
                                className="flex-1 px-3 py-2 text-sm rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)]"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 text-sm font-medium rounded-[var(--radius-md)] bg-[var(--color-accent-primary)] text-white hover:bg-[var(--color-accent-secondary)] transition-all duration-200 shadow-[var(--shadow-glow)]"
                            >
                                عضویت
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-[var(--color-text-muted)]">
                        © ۲۰۲۶ {SITE_NAME}. تمامی حقوق محفوظ است.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/about" className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-secondary)] transition-colors">
                            درباره ما
                        </Link>
                        <Link href="/contact" className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-secondary)] transition-colors">
                            تماس
                        </Link>
                        <Link href="/advertise" className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-secondary)] transition-colors">
                            تبلیغات
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
