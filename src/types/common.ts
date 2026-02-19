export type SortOption = "newest" | "oldest" | "popular" | "trending";

export type PaginatedResponse<T> = {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
};
