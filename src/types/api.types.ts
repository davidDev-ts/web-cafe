type PaginationMetadata = {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

type PaginatedResponse<T> = {
  data: T[];
  metadata: PaginationMetadata;
};

type SortOrder = "asc" | "desc";

export type { PaginatedResponse, PaginationMetadata, SortOrder };
