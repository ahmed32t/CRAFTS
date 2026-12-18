import type { SupabaseClient } from "@supabase/supabase-js";
import type { PaymentMethod } from "@/features/checkout/lib/checkout";

export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "preparing",
  "shipped",
  "completed",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  shipped: "Shipped",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const LIFECYCLE: Exclude<OrderStatus, "cancelled">[] = [
  "pending",
  "confirmed",
  "preparing",
  "shipped",
  "completed",
];

export type TrackingItem = {
  productName: string;
  imageUrl: string | null;
  quantity: number;
  unitPrice: number;
};

export type OrderTrackingResult = {
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  deliveryAddress: string;
  createdAt: string;
  customerName: string;
  items: TrackingItem[];
};

type TrackOrderRow = {
  order_number: string;
  status: string;
  total_amount: number;
  payment_method: string;
  delivery_address: string;
  created_at: string;
  customer_name: string;
  items: {
    product_name: string;
    image_url: string | null;
    quantity: number;
    unit_price: number;
  }[] | null;
};

export type TrackOrderOutcome =
  | { status: "found"; order: OrderTrackingResult }
  | { status: "not_found" }
  | { status: "error"; message: string };

/**
 * Order tracking (ticket 14): looks up an order by number via the
 * `track_order` SECURITY DEFINER function, distinguishing DB/RPC errors
 * from a missing order.
 */
export async function trackOrderWithStatus(
  client: SupabaseClient,
  orderNumber: string,
  email: string,
): Promise<TrackOrderOutcome> {
  const trimmedOrder = orderNumber.trim();
  const trimmedEmail = email.trim();
  if (!trimmedOrder || !trimmedEmail) return { status: "not_found" };

  const { data, error } = await client.rpc("track_order", {
    p_order_number: trimmedOrder,
    p_email: trimmedEmail,
  });

  if (error) {
    return {
      status: "error",
      message:
        error.code === "PGRST202"
          ? "Order tracking is not yet enabled in the database (missing track_order function)."
          : error.message,
    };
  }

  const row = data as TrackOrderRow | null;
  if (!row || !row.order_number) return { status: "not_found" };

  return {
    status: "found",
    order: {
      orderNumber: row.order_number,
      status: row.status as OrderStatus,
      totalAmount: Number(row.total_amount),
      paymentMethod: row.payment_method as PaymentMethod,
      deliveryAddress: row.delivery_address,
      createdAt: row.created_at,
      customerName: row.customer_name,
      items: (row.items ?? []).map((item) => ({
        productName: item.product_name,
        imageUrl: item.image_url,
        quantity: item.quantity,
        unitPrice: Number(item.unit_price),
      })),
    },
  };
}

export async function trackOrder(
  client: SupabaseClient,
  orderNumber: string,
  email: string,
): Promise<OrderTrackingResult | null> {
  const outcome = await trackOrderWithStatus(client, orderNumber, email);
  return outcome.status === "found" ? outcome.order : null;
}
