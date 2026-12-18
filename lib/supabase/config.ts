/**
 * Centralized, validated Supabase client environment configuration.
 *
 * Uses literal `process.env.NEXT_PUBLIC_*` accesses so Next.js inlines them
 * into browser bundles, and normalizes accidental `/rest/v1/` suffixes or
 * trailing slashes on the project URL.
 */
export function getSupabaseEnv(): { url: string; key: string } {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!rawUrl || !key) {
    throw new Error(
      "Supabase is not configured: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY must be set.",
    );
  }

  const url = rawUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
  return { url, key };
}
