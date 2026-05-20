import type {
  CreateReviewPayload,
  Review,
  ReviewQueryParams,
} from "@/types/review.types";
import { api } from "./axios.instance";
import type { PaginatedResponse } from "@/types/api.types";

const reviewApi = {
  getList: (params?: ReviewQueryParams) =>
    api
      .get<PaginatedResponse<Review>>("/reviews", { params })
      .then((r) => r.data),
  createReview: (payload: CreateReviewPayload) =>
    api.post<Review>("/reviews", payload).then((r) => r.data),
};

export { reviewApi };
