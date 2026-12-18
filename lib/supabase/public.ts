import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "./config";

let publicClient: SupabaseClient | null = null;

/**
 * Reusable cookieless Supabase client for public, world-readable catalog reads
 * (`categories` and `products`).
 *
 * Reusing a single instance on the server keeps HTTP/TLS connections warm
 * (avoiding cold ~450ms handshakes per request) and avoids calling `cookies()`
 * on public catalog pages. Never use this client for authenticated, admin,
 * checkout, or user-scoped operations.
 */
export function createPublicClient(): SupabaseClient {
  if (!publicClient) {
    const { url, key } = getSupabaseEnv();
    publicClient = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }
  return publicClient;
}
