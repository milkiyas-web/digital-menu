import type { CategoryDTO } from "@/types/api";

import { requestJson } from "@/lib/api/request";

export async function getCategories(): Promise<CategoryDTO[]> {
  const response = await requestJson<{ success: true; message: string; data: CategoryDTO[] }>(
    "/api/categories",
  );

  if (!response.success) {
    throw new Error(response.message);
  }

  return response.data;
}
