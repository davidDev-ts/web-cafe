import type { SortOrder } from "./api.types";

type Review = {
  id: string;
  menu_item_id: string;
  reviewer_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

type ReviewSummary = {
  items: Omit<Review, "menu_item_id">[];
  total: number;
  averageRating: number;
};

type ReviewQueryParams = {
  page?: number;
  pageSize?: number;
  menuItemId?: string;
  minRating?: number;
  sortBy?: "created_at" | "rating";
  sortOrder?: SortOrder;
};

type CreateReviewPayload = {
  menuItemId: string;
  reviewerName: string;
  rating: number;
  comment: string;
};

export type { Review, ReviewSummary, ReviewQueryParams, CreateReviewPayload };
