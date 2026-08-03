import { success } from "@/lib/api-response";
import { toRouteErrorResponse } from "@/lib/api-route";
import { getRestaurant } from "@/services/restaurant.service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const restaurant = await getRestaurant();
    console.log("Restaurant loaded successfully:", restaurant);
    return success("Restaurant loaded successfully", restaurant);
  } catch (error) {
    console.error("Error loading restaurant:", error);
    return toRouteErrorResponse(error);
  }
}
