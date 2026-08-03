import type { RestaurantDTO } from "@/types/api";

import { requestJson } from "@/lib/api/request";

export async function getRestaurant(): Promise<RestaurantDTO> {
  const response = await requestJson<{ success: true; message: string; data: RestaurantDTO }>(
    "/api/restaurant",
  );

  if (!response.success) {
    throw new Error(response.message);
  }

  return response.data;
}
