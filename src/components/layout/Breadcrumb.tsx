import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
    label: string;
    href: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
    return (
        <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            {items.map((item, index) => (
                <div key={item.href} className="flex items-center gap-2">
                    {index > 0 && <ChevronRight className="w-4 h-4 rotate-180" />}
                    <Link
                        href={item.href}
                        className={`hover:text-[var(--color-accent-secondary)] transition-colors ${index === items.length - 1 ? "text-[var(--color-text-primary)] font-bold" : ""
                            }`}
                    >
                        {item.label}
                    </Link>
                </div>
            ))}
        </nav>
    );
}
