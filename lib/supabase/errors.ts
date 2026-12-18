/**
 * Detects PostgREST / PostgreSQL errors caused by a view or RPC function not
 * yet existing in the connected database (e.g. unapplied read-model migrations).
 */
export function isMissingDbObject(
  error: { code?: string; message?: string } | null | undefined,
): boolean {
  if (!error) return false;
  if (
    error.code === "PGRST202" ||
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42883"
  ) {
    return true;
  }
  return Boolean(error.message?.includes("Could not find the"));
}
