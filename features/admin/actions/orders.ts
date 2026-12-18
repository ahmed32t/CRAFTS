"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/features/admin/lib/auth";
import {
  transitionOrderStatus,
  type OrderStatus,
} from "@/features/admin/lib/orders/orders";

/**
 * Moves an Order through the lifecycle. Both `requireAdmin` and the
 * `transition_order_status` function enforce admin-only access.
 */
export async function transitionOrderStatusAction(
  orderId: string,
  status: OrderStatus,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const supabase = await createClient();
  const auth = await requireAdmin(supabase);
  if (!auth.ok) return auth;
  const result = await transitionOrderStatus(supabase, orderId, status);
  if (result.ok) {
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
  }
  return result;
}
