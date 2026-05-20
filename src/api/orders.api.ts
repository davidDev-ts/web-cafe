import type {
  OrderDetail,
  Order,
  OrderQueryParams,
  CreateOrderPayload,
  UpdateOrderPayload,
} from "@/types/order.types";
import { api } from "./axios.instance";
import type { PaginatedResponse } from "@/types/api.types";

const orderApi = {
  getList: (params?: OrderQueryParams) =>
    api
      .get<PaginatedResponse<Order>>("/orders", { params })
      .then((r) => r.data),
  getById: (id: string) =>
    api.get<OrderDetail>(`/orders/${id}`).then((r) => r.data),
  createOrder: (payload: CreateOrderPayload) =>
    api.post<Order>("/orders", payload).then((r) => r.data),
  updateOrder: (id: string, payload: UpdateOrderPayload) =>
    api.put<Order>(`/orders/${id}`, payload).then((r) => r.data),
  deleteOrder: (id: string) =>
    api.delete<void>(`/orders/${id}`).then((r) => r.data),
};

export { orderApi };
