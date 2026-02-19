"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";

interface FileUploadProps {
    onUploadSuccess: (file: any) => void;
}

export function FileUpload({ onUploadSuccess }: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const simulateUpload = async () => {
        if (!file) return;
        setUploading(true);
        setProgress(0);

        // Simulate progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);

        await new Promise((r) => setTimeout(r, 2200));

        const newFile = {
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + " MB",
            type: file.type,
            created_at: new Date().toISOString(),
            url: "#", // In real app, this would be Supabase URL
            uploader: "کاربر مهمان"
        };

        setUploading(false);
        setFile(null);
        setProgress(0);
        onUploadSuccess(newFile);
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                    "group relative aspect-[21/9] flex flex-col items-center justify-center border-2 border-dashed rounded-[var(--radius-xl)] transition-all cursor-pointer overflow-hidden",
                    isDragging
                        ? "border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)]/10 scale-[1.01]"
                        : "border-[var(--color-border)] hover:border-[var(--color-accent-primary)]/50 bg-[var(--color-bg-card)]"
                )}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                />

                <AnimatePresence mode="wait">
                    {!file && !uploading ? (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex flex-col items-center gap-4 p-8 text-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-[var(--color-accent-primary)]/20 transition-all duration-300">
                                📤
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
                                    فایل خود را اینجا رها کنید
                                </h3>
                                <p className="text-sm text-[var(--color-text-muted)] mt-1">
                                    یا کلیک کنید تا فایل را از سیستم انتخاب کنید
                                </p>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center gap-4 w-full px-8"
                        >
                            <div className="flex items-center gap-4 w-full p-4 rounded-[var(--radius-lg)] bg-[var(--color-bg-tertiary)]/50 border border-[var(--color-border)]">
                                <span className="text-3xl">📄</span>
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-[var(--color-text-primary)] truncate">
                                        {file?.name}
                                    </p>
                                    <p className="text-xs text-[var(--color-text-muted)]">
                                        {(file?.size! / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                </div>
                                {!uploading && (
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                        className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-full transition-colors"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>

                            {uploading && (
                                <div className="w-full space-y-2">
                                    <div className="h-2 w-full bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-neon-blue)]"
                                            animate={{ width: `${progress}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-center text-[var(--color-accent-primary)] font-bold">
                                        در حال آپلود... {progress}%
                                    </p>
                                </div>
                            )}

                            {!uploading && (
                                <Button
                                    onClick={(e) => { e.stopPropagation(); simulateUpload(); }}
                                    className="w-full"
                                    size="lg"
                                >
                                    شروع آپلود
                                </Button>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <p className="text-[10px] text-center text-[var(--color-text-muted)] mt-4">
                حداکثر حجم مجاز: ۱۰۰ مگابایت. تمامی فایل‌ها توسط سیستم آنتی ویروس اسکن می‌شوند.
            </p>
        </div>
    );
}
