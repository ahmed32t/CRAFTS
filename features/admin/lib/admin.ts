import type { SupabaseClient } from "@supabase/supabase-js";
import { isMissingDbObject } from "@/lib/supabase/errors";
import { listOrders, type OrderListItem } from "@/features/admin/lib/orders/orders";

/**
 * Admin dashboard aggregates (ticket 07). All six numbers come from the
 * `get_admin_kpis` Postgres function in one round-trip (ADR-0012) — no more
 * downloading every order row just to sum it. The function is security
 * definer with an is_admin() guard and derives sales/customer totals in SQL,
 * excluding cancelled Orders (a cancelled Order is undone, ADR-0002).
 */

export type AdminKpis = {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalCustomers: number;
  /** Sum of order totals, excluding cancelled Orders. */
  totalSales: number;
};

const EMPTY_KPIS: AdminKpis = {
  totalProducts: 0,
  totalOrders: 0,
  pendingOrders: 0,
  completedOrders: 0,
  totalCustomers: 0,
  totalSales: 0,
};

/** The jsonb shape returned by `get_admin_kpis` (snake_case keys). */
type KpisRow = {
  total_products: number;
  total_orders: number;
  pending_orders: number;
  completed_orders: number;
  total_customers: number;
  total_sales: number;
};

export async function getAdminKpis(client: SupabaseClient): Promise<AdminKpis> {
  const { data, error } = await client.rpc("get_admin_kpis");

  if (error) {
    if (isMissingDbObject(error)) {
      return getAdminKpisFallback(client);
    }
    return { ...EMPTY_KPIS };
  }

  const result = data as
    | { ok?: boolean; kpis?: KpisRow | null }
    | null
    | undefined;
  if (!result || result.ok !== true || !result.kpis) {
    return { ...EMPTY_KPIS };
  }

  const k = result.kpis;
  return {
    totalProducts: Number(k.total_products) || 0,
    totalOrders: Number(k.total_orders) || 0,
    pendingOrders: Number(k.pending_orders) || 0,
    completedOrders: Number(k.completed_orders) || 0,
    totalCustomers: Number(k.total_customers) || 0,
    totalSales: Number(k.total_sales) || 0,
  };
}

async function getAdminKpisFallback(client: SupabaseClient): Promise<AdminKpis> {
  const [productsRes, customersRes, ordersRes] = await Promise.all([
    client.from("products").select("id", { count: "exact", head: true }),
    client.from("customers").select("id", { count: "exact", head: true }),
    client.from("orders").select("status, total_amount"),
  ]);

  if (productsRes.error || customersRes.error || ordersRes.error) {
    return { ...EMPTY_KPIS };
  }

  const orders = (ordersRes.data ?? []) as { status: string; total_amount: number }[];
  let pendingOrders = 0;
  let completedOrders = 0;
  let totalSales = 0;

  for (const order of orders) {
    if (order.status === "pending") pendingOrders += 1;
    if (order.status === "completed") completedOrders += 1;
    if (order.status !== "cancelled") totalSales += Number(order.total_amount) || 0;
  }

  return {
    totalProducts: productsRes.count ?? 0,
    totalOrders: orders.length,
    pendingOrders,
    completedOrders,
    totalCustomers: customersRes.count ?? 0,
    totalSales,
  };
}

export type LowStockProduct = {
  id: string;
  name: string;
  stockQuantity: number;
  status: string;
};

export type AdminOverviewExtras = {
  totalCategories: number;
  lowStockProducts: LowStockProduct[];
  recentOrders: OrderListItem[];
};

export const LOW_STOCK_THRESHOLD = 5;

export async function getAdminOverviewExtras(
  client: SupabaseClient,
): Promise<AdminOverviewExtras> {
  const [categoriesRes, lowStockRes, allOrders] = await Promise.all([
    client.from("categories").select("id", { count: "exact", head: true }),
    client
      .from("products")
      .select("id, name, stock_quantity, status")
      .lte("stock_quantity", LOW_STOCK_THRESHOLD)
      .order("stock_quantity", { ascending: true })
      .limit(8),
    listOrders(client),
  ]);

  const lowStockProducts = ((lowStockRes.data ?? []) as {
    id: string;
    name: string;
    stock_quantity: number;
    status: string;
  }[]).map((row) => ({
    id: row.id,
    name: row.name,
    stockQuantity: Number(row.stock_quantity) || 0,
    status: row.status,
  }));

  return {
    totalCategories: categoriesRes.error ? 0 : (categoriesRes.count ?? 0),
    lowStockProducts,
    recentOrders: allOrders.slice(0, 5),
  };
}

export type ChartDataPoint = {
  month: string;
  orders: number;
  revenue: number;
};

/**
 * Chart data for the admin dashboard: order count and revenue per month for
 * the last 6 months. Queries the `orders` table directly, excluding
 * cancelled orders, and groups by `date_trunc('month', created_at)`.
 */
export async function getAdminChartData(
  client: SupabaseClient,
): Promise<ChartDataPoint[]> {
  const now = new Date();
  const months: ChartDataPoint[] = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en-US", { month: "short", year: "2-digit" });
    months.push({ month: label, orders: 0, revenue: 0 });
  }

  const startDate = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const startIso = startDate.toISOString();

  const { data, error } = await client
    .from("orders")
    .select("created_at, total_amount")
    .neq("status", "cancelled")
    .gte("created_at", startIso);

  if (error) return months;

  for (const row of data ?? []) {
    const d = new Date(row.created_at);
    const key = d.toLocaleString("en-US", { month: "short", year: "2-digit" });
    const point = months.find((m) => m.month === key);
    if (point) {
      point.orders += 1;
      point.revenue += Number(row.total_amount);
    }
  }

  return months;
}
