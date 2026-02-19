export function readingTime(text: string): number {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function formatReadingTime(minutes: number): string {
    if (minutes < 1) return "کمتر از ۱ دقیقه";
    return `${minutes} دقیقه مطالعه`;
}
