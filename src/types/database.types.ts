/* Auto-generated Supabase types placeholder */
/* Replace with: npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/types/database.types.ts */

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export type Database = {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    username: string;
                    display_name: string | null;
                    avatar_url: string | null;
                    bio: string | null;
                    role: "admin" | "editor" | "author" | "reader";
                    social_links: Json;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    username: string;
                    display_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    role?: "admin" | "editor" | "author" | "reader";
                    social_links?: Json;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    username?: string;
                    display_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    role?: "admin" | "editor" | "author" | "reader";
                    social_links?: Json;
                    updated_at?: string;
                };
            };
            categories: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    description: string | null;
                    icon: string | null;
                    color: string | null;
                    parent_id: string | null;
                    sort_order: number;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    description?: string | null;
                    icon?: string | null;
                    color?: string | null;
                    parent_id?: string | null;
                    sort_order?: number;
                };
                Update: {
                    name?: string;
                    slug?: string;
                    description?: string | null;
                    icon?: string | null;
                    color?: string | null;
                    parent_id?: string | null;
                    sort_order?: number;
                };
            };
            tags: {
                Row: { id: string; name: string; slug: string };
                Insert: { id?: string; name: string; slug: string };
                Update: { name?: string; slug?: string };
            };
            posts: {
                Row: {
                    id: string;
                    title: string;
                    slug: string;
                    excerpt: string | null;
                    content: string;
                    cover_image: string | null;
                    author_id: string;
                    category_id: string | null;
                    type: "news" | "article" | "tutorial" | "review";
                    status: "draft" | "published" | "archived";
                    is_featured: boolean;
                    is_breaking: boolean;
                    reading_time: number | null;
                    view_count: number;
                    published_at: string | null;
                    created_at: string;
                    updated_at: string;
                    seo_title: string | null;
                    seo_description: string | null;
                };
                Insert: {
                    id?: string;
                    title: string;
                    slug: string;
                    excerpt?: string | null;
                    content: string;
                    cover_image?: string | null;
                    author_id: string;
                    category_id?: string | null;
                    type: "news" | "article" | "tutorial" | "review";
                    status?: "draft" | "published" | "archived";
                    is_featured?: boolean;
                    is_breaking?: boolean;
                    reading_time?: number | null;
                    view_count?: number;
                    published_at?: string | null;
                    seo_title?: string | null;
                    seo_description?: string | null;
                };
                Update: {
                    title?: string;
                    slug?: string;
                    excerpt?: string | null;
                    content?: string;
                    cover_image?: string | null;
                    category_id?: string | null;
                    type?: "news" | "article" | "tutorial" | "review";
                    status?: "draft" | "published" | "archived";
                    is_featured?: boolean;
                    is_breaking?: boolean;
                    reading_time?: number | null;
                    view_count?: number;
                    published_at?: string | null;
                    seo_title?: string | null;
                    seo_description?: string | null;
                };
            };
            post_tags: {
                Row: { post_id: string; tag_id: string };
                Insert: { post_id: string; tag_id: string };
                Update: { post_id?: string; tag_id?: string };
            };
            reviews: {
                Row: {
                    id: string;
                    post_id: string;
                    product_id: string | null;
                    overall_score: number;
                    verdict: string | null;
                    pros: Json;
                    cons: Json;
                    award: "editors_choice" | "best_value" | "recommended" | null;
                };
                Insert: {
                    id?: string;
                    post_id: string;
                    product_id?: string | null;
                    overall_score: number;
                    verdict?: string | null;
                    pros?: Json;
                    cons?: Json;
                    award?: "editors_choice" | "best_value" | "recommended" | null;
                };
                Update: {
                    overall_score?: number;
                    verdict?: string | null;
                    pros?: Json;
                    cons?: Json;
                    award?: "editors_choice" | "best_value" | "recommended" | null;
                };
            };
            hardware_products: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    brand: string;
                    category: string;
                    specs: Json;
                    images: Json;
                    price_usd: number | null;
                    price_irr: number | null;
                    release_date: string | null;
                    buy_links: Json;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    brand: string;
                    category: string;
                    specs?: Json;
                    images?: Json;
                    price_usd?: number | null;
                    price_irr?: number | null;
                    release_date?: string | null;
                    buy_links?: Json;
                };
                Update: {
                    name?: string;
                    slug?: string;
                    brand?: string;
                    category?: string;
                    specs?: Json;
                    images?: Json;
                    price_usd?: number | null;
                    price_irr?: number | null;
                    release_date?: string | null;
                    buy_links?: Json;
                };
            };
            ai_tools: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    description: string | null;
                    logo_url: string | null;
                    website_url: string | null;
                    category: string | null;
                    pricing_model: "free" | "freemium" | "paid" | "enterprise" | null;
                    features: Json;
                    api_available: boolean;
                    rating: number | null;
                    post_id: string | null;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    description?: string | null;
                    logo_url?: string | null;
                    website_url?: string | null;
                    category?: string | null;
                    pricing_model?: "free" | "freemium" | "paid" | "enterprise" | null;
                    features?: Json;
                    api_available?: boolean;
                    rating?: number | null;
                    post_id?: string | null;
                };
                Update: {
                    name?: string;
                    slug?: string;
                    description?: string | null;
                    logo_url?: string | null;
                    website_url?: string | null;
                    category?: string | null;
                    pricing_model?: "free" | "freemium" | "paid" | "enterprise" | null;
                    features?: Json;
                    api_available?: boolean;
                    rating?: number | null;
                    post_id?: string | null;
                };
            };
            comments: {
                Row: {
                    id: string;
                    post_id: string;
                    author_id: string;
                    parent_id: string | null;
                    content: string;
                    is_approved: boolean;
                    likes_count: number;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    post_id: string;
                    author_id: string;
                    parent_id?: string | null;
                    content: string;
                    is_approved?: boolean;
                    likes_count?: number;
                };
                Update: {
                    content?: string;
                    is_approved?: boolean;
                    likes_count?: number;
                };
            };
            reactions: {
                Row: {
                    id: string;
                    user_id: string;
                    post_id: string;
                    type: "like" | "love" | "fire" | "clap";
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    post_id: string;
                    type: "like" | "love" | "fire" | "clap";
                };
                Update: {
                    type?: "like" | "love" | "fire" | "clap";
                };
            };
            bookmarks: {
                Row: { user_id: string; post_id: string; created_at: string };
                Insert: { user_id: string; post_id: string };
                Update: {};
            };
            newsletter_subscribers: {
                Row: {
                    id: string;
                    email: string;
                    is_active: boolean;
                    subscribed_at: string;
                    unsubscribed_at: string | null;
                };
                Insert: {
                    id?: string;
                    email: string;
                    is_active?: boolean;
                };
                Update: {
                    is_active?: boolean;
                    unsubscribed_at?: string | null;
                };
            };
            media: {
                Row: {
                    id: string;
                    file_name: string;
                    file_path: string;
                    file_size: number | null;
                    mime_type: string | null;
                    alt_text: string | null;
                    uploaded_by: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    file_name: string;
                    file_path: string;
                    file_size?: number | null;
                    mime_type?: string | null;
                    alt_text?: string | null;
                    uploaded_by?: string | null;
                };
                Update: {
                    alt_text?: string | null;
                };
            };
        };
        Views: {};
        Functions: {};
        Enums: {};
    };
};

/* Helper types */
export type Tables<T extends keyof Database["public"]["Tables"]> =
    Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
    Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
    Database["public"]["Tables"][T]["Update"];
