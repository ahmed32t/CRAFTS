"use server";

import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/features/admin/lib/auth";
import {
  createCategory,
  deleteCategory,
  renameCategory,
  type CategoryMutationResult,
  type DeleteCategoryResult,
} from "@/features/admin/lib/categories/categories";

/**
 * Category write actions (ticket 08). Both Server Action verification
 * (`requireAdmin`) and the RLS admin policies on `categories` enforce admin-only
 * access.
 */

export async function createCategoryAction(
  name: string,
): Promise<CategoryMutationResult> {
  const supabase = await createClient();
  const auth = await requireAdmin(supabase);
  if (!auth.ok) return auth;
  return createCategory(supabase, name);
}

export async function renameCategoryAction(
  id: string,
  name: string,
): Promise<CategoryMutationResult> {
  const supabase = await createClient();
  const auth = await requireAdmin(supabase);
  if (!auth.ok) return auth;
  return renameCategory(supabase, id, name);
}

export async function deleteCategoryAction(
  id: string,
): Promise<DeleteCategoryResult> {
  const supabase = await createClient();
  const auth = await requireAdmin(supabase);
  if (!auth.ok) return auth;
  return deleteCategory(supabase, id);
}
