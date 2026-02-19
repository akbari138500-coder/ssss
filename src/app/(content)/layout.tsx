import { Sidebar } from "@/components/layout/Sidebar";

export default function ContentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="max-w-7xl mx-auto px-[var(--spacing-container)] py-8">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">{children}</div>
                <Sidebar />
            </div>
        </div>
    );
}
