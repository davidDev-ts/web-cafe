import type { MenuItem, MenuQueryParams } from "@/types/menu.types";
import { api } from "./axios.instance";
import type { PaginatedResponse } from "@/types/api.types";
import type { ReviewSummary } from "@/types/review.types";

const menuApi = {
  getList: (params?: MenuQueryParams) =>
    api
      .get<PaginatedResponse<MenuItem>>("/menu", { params })
      .then((r) => r.data),
  getById: (id: string) =>
    api
      .get<{ menuItem: MenuItem; reviews: ReviewSummary }>(`/menu/${id}`)
      .then((r) => r.data),
};

export { menuApi };
