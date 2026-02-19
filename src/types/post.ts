import type { Tables } from "./database.types";

export type Post = Tables<"posts"> & {
    author?: Tables<"profiles">;
    category?: Tables<"categories">;
    tags?: Tables<"tags">[];
};

export type PostWithReview = Post & {
    review?: Tables<"reviews">;
};
