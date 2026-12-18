"use client";

import { useEffect, useRef, useState } from "react";
import { Search, Download, Package, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  trackOrderWithStatus,
  type OrderTrackingResult,
  ORDER_STATUS_LABELS,
} from "@/features/tracking/lib/tracking";
import { OrderStatusBar } from "@/features/tracking/components/order-status-bar";
import { downloadReceipt } from "@/features/tracking/lib/download-receipt";
import { ProductImage } from "@/components/product-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const STORAGE_KEY = "cube-store-tracking";

const priceFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

function loadSaved(): { orderNumber: string; email: string } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as { orderNumber: string; email: string };
  } catch {
    return null;
  }
}

function saveTracking(orderNumber: string, email: string) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ orderNumber, email }));
  } catch {
    // localStorage might be full or unavailable
  }
}

export function TrackOrderForm() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OrderTrackingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);
  const statusRef = useRef<string | null>(null);
  const updatedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  statusRef.current = result?.status ?? null;

  useEffect(
    () => () => {
      if (updatedTimerRef.current) clearTimeout(updatedTimerRef.current);
    },
    [],
  );

  // Hydrate saved tracking credentials client-side only (avoids SSR mismatch)
  useEffect(() => {
    const saved = loadSaved();
    if (saved?.orderNumber && saved?.email) {
      setOrderNumber(saved.orderNumber);
      setEmail(saved.email);
      void handleSubmitDirect(saved.orderNumber, saved.email);
    }
  }, []);

  // Realtime subscription: re-fetch when order status changes
  const trackedOrderNumber = result?.orderNumber ?? null;
  useEffect(() => {
    if (!trackedOrderNumber) return;

    const supabase = createClient();
    const channel = supabase
      .channel(`order-tracking-${trackedOrderNumber}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "orders",
          filter: `order_number=eq.${trackedOrderNumber}`,
        },
        async () => {
          const outcome = await trackOrderWithStatus(supabase, trackedOrderNumber, email);
          if (outcome.status === "found" && outcome.order.status !== statusRef.current) {
            setResult(outcome.order);
            setUpdated(true);
            if (updatedTimerRef.current) clearTimeout(updatedTimerRef.current);
            updatedTimerRef.current = setTimeout(() => setUpdated(false), 3000);
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [trackedOrderNumber, email]);

  async function handleSubmitDirect(orderNum: string, emailAddr: string) {
    setLoading(true);
    setError(null);
    setResult(null);

    const supabase = createClient();
    const outcome = await trackOrderWithStatus(supabase, orderNum, emailAddr);

    if (outcome.status === "error") {
      setError(outcome.message);
    } else if (outcome.status === "not_found") {
      setError(
        "No order found with those details. Please check your order number and email. " +
          "Make sure you're entering the full order number (e.g., ORD-20260810-0001). " +
          "If you just placed your order, it may take a moment to appear.",
      );
    } else {
      setResult(outcome.order);
      saveTracking(orderNum, emailAddr);
    }

    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await handleSubmitDirect(orderNumber, email);
  }

  async function handleDownloadReceipt() {
    if (!result) return;
    try {
      await downloadReceipt({
        orderNumber: result.orderNumber,
        totalAmount: result.totalAmount,
        paymentMethod: result.paymentMethod,
        deliveryAddress: result.deliveryAddress,
        customerName: result.customerName,
        createdAt: result.createdAt,
        items: result.items.map((item) => ({
          name: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      });
    } catch {
      setError("Could not generate receipt. Please try again.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="Order number (e.g., ORD-20260810-0001)"
              aria-label="Order number"
              className="pl-9"
            />
          </div>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email used at checkout"
            aria-label="Email address"
          />
        </div>
        <Button
          type="submit"
          disabled={loading || !orderNumber.trim() || !email.trim()}
          className="w-full sm:w-auto"
        >
          {loading ? "Searching…" : "Track order"}
        </Button>
      </form>

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <div className="flex items-start gap-3">
            <Package className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="mt-6 space-y-6">
          {/* Status update notification */}
          {updated && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-700 dark:text-emerald-400">
              <RefreshCw className="mr-2 inline-block h-4 w-4 animate-spin" />
              Order status updated!
            </div>
          )}

          {/* Status Bar */}
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <h2 className="mb-1 font-display text-lg font-bold tracking-tight">
              {result.orderNumber}
            </h2>
            <p className="mb-5 text-sm text-muted-foreground">
              Status:{" "}
              <span className="font-medium text-foreground">
                {ORDER_STATUS_LABELS[result.status]}
              </span>
            </p>
            <OrderStatusBar status={result.status} />
          </div>

          {/* Order Summary */}
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Order summary
            </h3>
            <ul className="divide-y divide-border">
              {result.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 py-3 first:pt-0 last:pb-0 sm:gap-3"
                >
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-border bg-muted sm:h-12 sm:w-12">
                    <ProductImage
                      src={item.imageUrl}
                      alt={item.productName}
                      fallbackText=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {item.productName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {priceFormatter.format(item.unitPrice)} &times;{" "}
                      {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold tabular-nums">
                    {priceFormatter.format(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold sm:text-base">
              <span>Total</span>
              <span className="tabular-nums">
                {priceFormatter.format(result.totalAmount)}
              </span>
            </div>

            <Button
              onClick={handleDownloadReceipt}
              variant="outline"
              className="mt-4 w-full"
            >
              <Download className="h-4 w-4" />
              Download receipt
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
