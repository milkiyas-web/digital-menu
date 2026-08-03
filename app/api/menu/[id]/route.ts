import { success } from "@/lib/api-response";
import { toRouteErrorResponse } from "@/lib/api-route";
import { getMenuItem } from "@/services/menu.service";

export const dynamic = "force-dynamic";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const menuItem = await getMenuItem(id);
    return success("Menu item loaded successfullyyy", menuItem);
  } catch (error) {
    return toRouteErrorResponse(error);
  }
}
