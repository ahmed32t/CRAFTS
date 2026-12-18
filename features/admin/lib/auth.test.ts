import { describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireAdmin } from "./auth";

function mockAuthClient(result: {
  user: { app_metadata?: Record<string, unknown>; user_metadata?: Record<string, unknown> } | null;
  error?: { message: string } | null;
}): SupabaseClient {
  return {
    auth: {
      getUser: async () => ({
        data: { user: result.user },
        error: result.error ?? null,
      }),
    },
  } as unknown as SupabaseClient;
}

describe("requireAdmin", () => {
  it("rejects unauthenticated callers", async () => {
    const res = await requireAdmin(mockAuthClient({ user: null }));
    expect(res.ok).toBe(false);
  });

  it("rejects users with role in user_metadata instead of app_metadata", async () => {
    const res = await requireAdmin(
      mockAuthClient({
        user: { app_metadata: {}, user_metadata: { role: "admin" } },
      }),
    );
    expect(res.ok).toBe(false);
  });

  it("allows users with app_metadata.role === 'admin'", async () => {
    const res = await requireAdmin(
      mockAuthClient({
        user: { app_metadata: { role: "admin" } },
      }),
    );
    expect(res).toEqual({ ok: true });
  });
});
