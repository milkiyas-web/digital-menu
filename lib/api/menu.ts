import type { MenuDetailsDTO, MenuItemDTO, MenuListResponseDTO, PaginationDTO } from "@/types/api";

import { requestJson } from "@/lib/api/request";

export type MenuFilters = {
  category?: string;
  search?: string;
  sort?: "price" | "name" | "newest" | "displayOrder";
  popular?: boolean;
  available?: boolean;
  page?: number;
  limit?: number;
};

function buildQueryString(filters?: MenuFilters) {
  if (!filters) {
    return "";
  }

  const searchParams = new URLSearchParams();

  if (filters.category) searchParams.set("category", filters.category);
  if (filters.search) searchParams.set("search", filters.search);
  if (filters.sort) searchParams.set("sort", filters.sort);
  if (typeof filters.popular === "boolean") searchParams.set("popular", String(filters.popular));
  if (typeof filters.available === "boolean") searchParams.set("available", String(filters.available));
  if (typeof filters.page === "number") searchParams.set("page", String(filters.page));
  if (typeof filters.limit === "number") searchParams.set("limit", String(filters.limit));

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

export async function getMenu(filters?: MenuFilters): Promise<MenuListResponseDTO> {
  const response = await requestJson<{
    success: true;
    message: string;
    data: MenuItemDTO[];
    pagination: PaginationDTO;
  }>(`/api/menu${buildQueryString(filters)}`);

  if (!response.success) {
    throw new Error(response.message);
  }

  return {
    items: response.data,
    pagination: response.pagination,
  };
}

export async function getMenuItem(id: string): Promise<MenuDetailsDTO> {
  const response = await requestJson<{
    success: true;
    message: string;
    data: MenuDetailsDTO;
  }>(`/api/menu/${id}`);

  if (!response.success) {
    throw new Error(response.message);
  }

  return response.data;
}
