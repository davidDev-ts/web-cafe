import type { SortOrder } from "./api.types";
import type { MenuItem } from "./menu.types";

type OrderStatus = "PENDING" | "PROCESSING" | "COMPLETED";

type OrderCartItem = {
  menuItemId: string;
  quantity: number;
  notes: string;
};

type OrderCartItemDetail = {
  quantity: number;
  notes: string;
  menuItem: MenuItem;
};

type Order = {
  id: string;
  customer_name: string;
  table_number: number;
  cart: OrderCartItem[];
  status: OrderStatus;
  total: number;
  created_at: string;
  updated_at: string;
};

type OrderDetail = Omit<Order, "cart"> & {
  cart: OrderCartItemDetail[];
};

type CreateOrderPayload = {
  customerName: string;
  tableNumber: number;
  cart: OrderCartItem[];
};

type OrderQueryParams = {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: OrderStatus;
  sortBy?: "created_at" | "customerName" | "tableNumber" | "total" | "status";
  sortOrder?: SortOrder;
};

type UpdateOrderPayload = {
  status: OrderStatus;
};

export type {
  OrderStatus,
  OrderCartItemDetail,
  OrderCartItem,
  Order,
  OrderDetail,
  CreateOrderPayload,
  OrderQueryParams,
  UpdateOrderPayload,
};
