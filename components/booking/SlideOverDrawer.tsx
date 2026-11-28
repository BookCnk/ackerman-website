"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";
import { formatTHB } from "@/lib/mock-erp-data";

export default function SlideOverDrawer() {
  const router = useRouter();
  const {
    cartEntries,
    fulfillmentMode,
    setFulfillmentMode,
    updateQuantity,
    removeItem,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    setInspectedBuildId,
  } = useBooking();

  if (!isCartDrawerOpen) return null;

  const closeAll = () => {
    setIsCartDrawerOpen(false);
    setInspectedBuildId(null);
  };

  const partsSubtotal = cartEntries.reduce(
    (sum, e) => sum + e.item.partPrice * e.quantity,
    0
  );
  const laborSubtotal =
    fulfillmentMode === "INSTALL"
      ? cartEntries.reduce((sum, e) => sum + e.item.laborPrice, 0)
      : 0;
  const grandTotal = partsSubtotal + laborSubtotal;
  const maxLeadTime = cartEntries.reduce(
    (max, e) =>
      Math.max(max, e.item.stockStatus === "PRE_ORDER" ? e.item.leadTimeDays || 14 : 0),
    0
  );
  const hasPreOrder = cartEntries.some((e) => e.item.stockStatus === "PRE_ORDER");

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={closeAll}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-background text-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-heading text-lg font-semibold">
            ตะกร้าสินค้า ({cartEntries.length})
          </h2>
          <button
            type="button"
            onClick={closeAll}
            aria-label="ปิดตะกร้า"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface text-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {cartEntries.length > 0 && (
          <div className="border-b border-border bg-surface px-5 py-3">
            <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-surface-elevated p-1">
              <button
                type="button"
                onClick={() => setFulfillmentMode("INSTALL")}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition ${
                  fulfillmentMode === "INSTALL"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Wrench className="h-3.5 w-3.5 text-primary" />
                <span>ติดตั้งที่อู่</span>
              </button>
              <button
                type="button"
                onClick={() => setFulfillmentMode("DELIVERY")}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition ${
                  fulfillmentMode === "DELIVERY"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Truck className="h-3.5 w-3.5 text-primary" />
                <span>จัดส่งถึงบ้าน</span>
              </button>
            </div>
          </div>
        )}

        <div className="clean-modal-scrollbar flex-1 overflow-y-auto p-5">
          {cartEntries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-muted">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <p className="mt-4 font-heading text-base font-semibold">
                ตะกร้าสินค้ายังว่างอยู่
              </p>
              <p className="mt-1 max-w-xs text-xs text-muted">
                เลือกชมโช๊คอัพ ช่วงล่าง เบรก ล้อแม็ก และยาง หรือจองบริการอู่ได้เลย
              </p>
              <div className="mt-5 flex w-full max-w-xs flex-col gap-2">
                <Link
                  href="/shop"
                  onClick={closeAll}
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-white"
                >
                  ไปเลือกชมสินค้า
                </Link>
                <Link
                  href="/booking?mode=service"
                  onClick={closeAll}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-surface text-xs font-medium text-foreground"
                >
                  จองบริการตรวจเช็คช่วงล่าง
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {hasPreOrder && fulfillmentMode === "INSTALL" && (
                <div className="flex items-start gap-2 rounded-lg bg-warning/10 p-3 text-xs text-foreground">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                  <span>
                    มีสินค้า Pre-order วันนัดติดตั้งเร็วที่สุดจะเริ่มในอีก {maxLeadTime} วัน
                  </span>
                </div>
              )}

              {cartEntries.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-xl border border-border bg-surface p-3"
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-background">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${encodeURIComponent(item.id)}`}
                        onClick={closeAll}
                        className="line-clamp-2 text-xs font-semibold text-foreground hover:text-primary"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="ลบรายการ"
                        className="text-muted hover:text-primary"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-border bg-background">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, quantity - 1)}
                          className="inline-flex h-7 w-7 items-center justify-center text-muted hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-7 text-center font-mono text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, quantity + 1)}
                          className="inline-flex h-7 w-7 items-center justify-center text-muted hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-xs font-bold tabular-nums">
                        {formatTHB(item.partPrice * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartEntries.length > 0 && (
          <div className="border-t border-border bg-surface p-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-muted">
                <span>รวมค่าสินค้า</span>
                <span className="font-mono text-foreground">{formatTHB(partsSubtotal)}</span>
              </div>
              {fulfillmentMode === "INSTALL" && (
                <div className="flex justify-between text-muted">
                  <span>ค่าแรงติดตั้งประเมิน</span>
                  <span className="font-mono text-foreground">{formatTHB(laborSubtotal)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-border pt-2.5 text-sm font-bold">
                <span>ยอดรวมประเมิน</span>
                <span className="font-mono text-base text-foreground">{formatTHB(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                closeAll();
                router.push(
                  fulfillmentMode === "DELIVERY" ? "/booking?mode=delivery" : "/booking?mode=install"
                );
              }}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              <span>
                {fulfillmentMode === "INSTALL"
                  ? "ดำเนินการจองคิวติดตั้ง"
                  : "ดำเนินการสั่งซื้อจัดส่ง"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
