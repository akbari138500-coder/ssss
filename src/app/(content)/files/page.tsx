"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const FileUpload = dynamic(() => import("@/components/interactive/FileUpload").then(mod => mod.FileUpload), {
    loading: () => <div className="h-40 glass rounded-[var(--radius-xl)] animate-pulse flex items-center justify-center text-[var(--color-text-muted)]">در حال بارگذاری فرم آپلود...</div>,
    ssr: false
});

const FileCard = dynamic(() => import("@/components/content/FileCard").then(mod => mod.FileCard), {
    loading: () => <div className="h-32 glass rounded-[var(--radius-xl)] animate-pulse" />,
    ssr: false
});

const INITIAL_FILES = [
    {
        id: "1",
        name: "بررسی_بازار_آی‌تی_۲۰۲۶.pdf",
        size: "4.2 MB",
        type: "application/pdf",
        created_at: "2026-02-18T10:00:00Z",
        url: "#",
        uploader: "تیم تحریریه"
    },
    {
        id: "2",
        name: "لوگو_جدید_تک‌پالس_وکتور.zip",
        size: "12.8 MB",
        type: "application/zip",
        created_at: "2026-02-17T14:30:00Z",
        url: "#",
        uploader: "واحد گرافیک"
    },
    {
        id: "3",
        name: "والپیپر_اختصاصی_هوش_مصنوعی.jpg",
        size: "8.5 MB",
        type: "image/jpeg",
        created_at: "2026-02-16T09:20:00Z",
        url: "#",
        uploader: "علیرضا احمدی"
    },
    {
        id: "4",
        name: "پادکست_شماره_۴۲_آینده_تراشه‌ها.mp3",
        size: "45.0 MB",
        type: "audio/mpeg",
        created_at: "2026-02-15T18:00:00Z",
        url: "#",
        uploader: "مریم راد"
    }
];

export default function SharedFilesPage() {
    const [files, setFiles] = useState(INITIAL_FILES);

    const handleUploadSuccess = (newFile: any) => {
        setFiles([newFile, ...files]);
    };

    return (
        <div className="max-w-7xl mx-auto px-[var(--spacing-container)] py-12 md:py-20">
            {/* Header */}
            <div className="text-center space-y-4 mb-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-accent-primary)]/10 border border-[var(--color-accent-primary)]/20 text-[var(--color-accent-primary)] text-sm font-bold"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent-primary)] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-primary)]"></span>
                    </span>
                    اشتراک‌گذاری آزاد
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-5xl font-black gradient-text"
                >
                    فضای ابری مشترک TechPulse
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-[var(--color-text-muted)] max-w-2xl mx-auto font-medium"
                >
                    در این فضا می‌توانید فایل‌های مرتبط با تکنولوژی را آپلود کرده و با سایر کاربران به اشتراک بگذارید.
                </motion.p>
            </div>

            {/* Upload Section */}
            <section className="mb-20">
                <FileUpload onUploadSuccess={handleUploadSuccess} />
            </section>

            {/* Files List */}
            <section className="space-y-8">
                <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-3">
                        <div className="w-1.5 h-6 rounded-full bg-[var(--color-neon-blue)]" />
                        آخرین فایل‌های به اشتراک گذاشته شده
                    </h2>
                    <span className="text-sm text-[var(--color-text-muted)]">
                        تعداد کل: {files.length} فایل
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {files.map((file, index) => (
                            <FileCard key={file.id} file={file} index={index} />
                        ))}
                    </AnimatePresence>
                </div>
            </section>

            {/* Terms */}
            <footer className="mt-20 p-8 rounded-[var(--radius-xl)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-center">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-2">قوانین اشتراک‌گذاری</h3>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                    لطفاً از آپلود فایل‌های دارای کپی‌رایت، محتوای غیراخلاقی یا بدافزار خودداری کنید.
                    TechPulse مسئولیتی در قبال محتوای فایل‌های آپلود شده توسط کاربران ندارد.
                </p>
            </footer>
        </div>
    );
}
