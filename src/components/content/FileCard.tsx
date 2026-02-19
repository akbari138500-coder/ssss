"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface FileItem {
    id: string;
    name: string;
    size: string;
    type: string;
    created_at: string;
    url: string;
    uploader: string;
}

interface FileCardProps {
    file: FileItem;
    index: number;
}

export function FileCard({ file, index }: FileCardProps) {
    const isImage = file.type.startsWith("image/");
    const isPDF = file.type === "application/pdf";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative flex flex-col p-4 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-accent-primary)]/50 hover:shadow-[var(--shadow-glow)] transition-all duration-300 glass-card"
        >
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] flex items-center justify-center text-2xl">
                    {isImage ? "🖼️" : isPDF ? "📄" : "📦"}
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-[var(--color-text-primary)] truncate group-hover:text-[var(--color-accent-secondary)] transition-colors">
                        {file.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-[var(--color-text-muted)]">{file.size}</span>
                        <span className="text-[10px] text-[var(--color-accent-primary)]/60 font-bold bg-[var(--color-accent-primary)]/5 px-1.5 py-0.5 rounded cursor-default">
                            {file.uploader}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between mt-5 pt-3 border-t border-[var(--color-border)]">
                <span className="text-[10px] text-[var(--color-text-muted)]">
                    {new Date(file.created_at).toLocaleDateString("fa-IR")}
                </span>
                <a
                    href={file.url}
                    download
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)] text-[10px] font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-accent-primary)] hover:text-white transition-all"
                >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    دریافت فایل
                </a>
            </div>
        </motion.div>
    );
}
