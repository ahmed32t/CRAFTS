import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side authorization guard for Admin Server Actions.
 *
 * Uses `supabase.auth.getUser()` (which verifies the JWT against Supabase Auth)
 * and checks `app_metadata.role === "admin"`, matching the database `is_admin()`
 * function and `AdminGate` (never `user_metadata`).
 */
export async function requireAdmin(
  client: SupabaseClient,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const {
    data: { user },
    error,
  } = await client.auth.getUser();

  if (error || !user) {
    return { ok: false, message: "Authentication required. Please log in." };
  }

  if (user.app_metadata?.role !== "admin") {
    return { ok: false, message: "Unauthorized: admin access required." };
  }

  return { ok: true };
}
