"use client";

import { cn } from "@/lib/utils/cn";
import { useState } from "react";

interface Tab {
    id: string;
    label: string;
    icon?: React.ReactNode;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onChange: (id: string) => void;
    className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
    return (
        <div className={cn("flex gap-1 p-1 rounded-[var(--radius-lg)] bg-[var(--color-bg-tertiary)]", className)}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-[var(--radius-md)] text-sm font-medium transition-all duration-200",
                        activeTab === tab.id
                            ? "bg-[var(--color-accent-primary)] text-white shadow-[var(--shadow-glow)]"
                            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-card)]"
                    )}
                >
                    {tab.icon}
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
