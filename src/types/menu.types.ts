import type { SortOrder } from "./api.types";

type MenuCategory =
  | "Pastries"
  | "Coffee"
  | "Desserts"
  | "Non-Coffee"
  | "Sandwiches";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: MenuCategory;
  is_available: boolean;
  created_at: string;
};

type MenuQueryParams = {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: MenuCategory;
  sortBy?: "name" | "price" | "category";
  sortOrder?: SortOrder;
};

export type { MenuCategory, MenuItem, MenuQueryParams };
