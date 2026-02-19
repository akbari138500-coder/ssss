"use client";

import { useState } from "react";

interface CommentSectionProps {
    postId: string;
}

export function CommentSection({ postId }: CommentSectionProps) {
    const [comment, setComment] = useState("");

    return (
        <section className="space-y-8 py-8 border-t border-[var(--color-border)]">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">نظرات کاربران</h2>

            {/* Comment Form */}
            <div className="space-y-4">
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="نظر خود را درباره این مقاله بنویسید..."
                    className="w-full h-32 p-4 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-primary)] transition-colors resize-none"
                />
                <button
                    disabled={!comment.trim()}
                    className="px-8 py-3 rounded-[var(--radius-lg)] bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] text-white font-bold hover:shadow-[var(--shadow-glow)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    ارسال نظر
                </button>
            </div>

            {/* Empty State / Demo List */}
            <div className="pt-8 text-center text-[var(--color-text-muted)]">
                <p>هنوز نظری برای این مطلب ثبت نشده است. اولین نفر باشید!</p>
            </div>
        </section>
    );
}
