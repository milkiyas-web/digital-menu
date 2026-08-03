import { success } from "@/lib/api-response";
import { toRouteErrorResponse } from "@/lib/api-route";
import { getMenu } from "@/services/menu.service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const menu = await getMenu(new URL(request.url).searchParams);
    return success("Menu loaded successfully", menu.items, {
      pagination: menu.pagination,
    });
  } catch (error) {
    return toRouteErrorResponse(error);
  }
}
