import { success } from "@/lib/api-response";
import { toRouteErrorResponse } from "@/lib/api-route";
import { getCategories } from "@/services/category.service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await getCategories();
    console.log("Categories loaded successfully:", categories);
    return success("Categories loaded successfully", categories);
  } catch (error) {
    console.error("Error loading categories:", error);
    return toRouteErrorResponse(error);
  }
}
