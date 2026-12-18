import Link from "next/link";
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  Clock3,
  FolderTree,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { KpiCard } from "@/features/admin/components/kpi-card";
import { AdminCharts } from "@/features/admin/components/admin-charts";
import { OrderStatusBadge } from "@/features/admin/components/order-status-badge";
import {
  getAdminChartData,
  getAdminKpis,
  getAdminOverviewExtras,
  LOW_STOCK_THRESHOLD,
} from "@/features/admin/lib/admin";
import { createClient } from "@/lib/supabase/server";

const currency = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const [kpis, chartData, extras] = await Promise.all([
    getAdminKpis(supabase),
    getAdminChartData(supabase),
    getAdminOverviewExtras(supabase),
  ]);

  const cards = [
    {
      label: "Total Products",
      value: kpis.totalProducts.toLocaleString(),
      icon: Package,
    },
    {
      label: "Total Categories",
      value: extras.totalCategories.toLocaleString(),
      icon: FolderTree,
    },
    {
      label: "Total Orders",
      value: kpis.totalOrders.toLocaleString(),
      icon: ShoppingCart,
    },
    {
      label: "Pending Orders",
      value: kpis.pendingOrders.toLocaleString(),
      icon: Clock3,
    },
    {
      label: "Completed Orders",
      value: kpis.completedOrders.toLocaleString(),
      icon: CheckCircle2,
    },
    {
      label: "Total Customers",
      value: kpis.totalCustomers.toLocaleString(),
      icon: Users,
    },
    {
      label: "Total Sales",
      value: currency.format(kpis.totalSales),
      icon: Banknote,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Overview of the store, updated live as Customers place orders.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <AdminCharts data={chartData} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Low-stock products */}
        <section className="rounded-xl border border-border bg-background p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Low-stock products (&le; {LOW_STOCK_THRESHOLD})
            </h2>
            <Link
              href="/admin/products"
              className="text-xs font-medium text-primary hover:underline"
            >
              Manage inventory
            </Link>
          </div>
          {extras.lowStockProducts.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              All products are well stocked.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {extras.lowStockProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <span className="truncate font-medium">{product.name}</span>
                  <span
                    className={
                      product.stockQuantity === 0
                        ? "shrink-0 rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive"
                        : "shrink-0 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400"
                    }
                  >
                    {product.stockQuantity === 0
                      ? "Out of stock"
                      : `${product.stockQuantity} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent orders */}
        <section className="rounded-xl border border-border bg-background p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Recent orders
            </h2>
            <Link
              href="/admin/orders"
              className="text-xs font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          {extras.recentOrders.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              No orders yet — they will appear here as guests check out.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {extras.recentOrders.map((order) => (
                <li
                  key={order.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {order.orderNumber}
                    </Link>
                    <p className="truncate text-xs text-muted-foreground">
                      {order.customerName} ·{" "}
                      {dateFormatter.format(new Date(order.createdAt))}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <OrderStatusBadge status={order.status} />
                    <span className="tabular-nums font-medium">
                      {currency.format(order.totalAmount)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
