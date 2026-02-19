import type { Metadata } from "next";
import { Vazirmatn, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SearchModal } from "@/components/interactive/SearchModal";
import { PageWrapper } from "@/components/layout/PageWrapper";

const vazir = Vazirmatn({
    subsets: ["arabic"],
    variable: "--font-vazir",
    display: "swap",
});

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://techpulse.ir"),
    title: {
        default: "TechPulse — اخبار تکنولوژی، هوش مصنوعی و بررسی سخت‌افزار",
        template: "%s | TechPulse",
    },
    description:
        "پلتفرم پیشرو اخبار تکنولوژی، هوش مصنوعی و بررسی تخصصی سخت‌افزار. همیشه یک قدم جلوتر.",
    keywords: ["تکنولوژی", "هوش مصنوعی", "سخت‌افزار", "بررسی", "اخبار فناوری"],
    authors: [{ name: "TechPulse" }],
    creator: "TechPulse Team",
    publisher: "TechPulse",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "website",
        siteName: "TechPulse",
        locale: "fa_IR",
        url: "/",
        images: [
            {
                url: "/og-image.png", // Ensure this exists or use a dynamic one
                width: 1200,
                height: 630,
                alt: "TechPulse - دنیای فناوری در دستان شما",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "TechPulse — دنیای فناوری",
        description: "پلتفرم پیشرو اخبار تکنولوژی و بررسی تخصصی",
        creator: "@techpulse_ir",
        images: ["/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fa" dir="rtl" data-theme="dark" suppressHydrationWarning>
            <body
                className={`${vazir.variable} ${outfit.variable} font-sans antialiased`}
            >
                <Header />
                <SearchModal />
                <main className="min-h-screen pt-16">
                    <PageWrapper>{children}</PageWrapper>
                </main>
                <Footer />
                <ScrollToTop />
            </body>
        </html>
    );
}
