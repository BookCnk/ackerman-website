"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";
import {
  FulfillmentMode,
  getDefaultQuantityForItem,
  isWheelOrTireItem,
  useBooking,
} from "@/components/booking/BookingContext";
import {
  CatalogItem,
  VEHICLES,
  formatTHB,
  getSmartProductGallery,
} from "@/lib/mock-erp-data";

export default function ProductDetailClient({ item }: { item: CatalogItem }) {
  const {
    selectedVehicleId,
    fulfillmentMode,
    setFulfillmentMode,
    addItem,
    toggleSavedItem,
    isItemSaved,
  } = useBooking();

  const wheelOrTire = isWheelOrTireItem(item);
  const [quantity, setQuantity] = useState<number>(() => getDefaultQuantityForItem(item));
  const [localMode, setLocalMode] = useState<FulfillmentMode>(fulfillmentMode);
  const [openAccordion, setOpenAccordion] = useState<"SPECS" | "WARRANTY" | null>("SPECS");

  const gallery = useMemo(
    () =>
      item.galleryImages && item.galleryImages.length > 0
        ? item.galleryImages
        : getSmartProductGallery(item.category, item.brand, item.name),
    [item]
  );
  const [activeImage, setActiveImage] = useState<string>(item.image || gallery[0]);

  const currentVehicle = VEHICLES.find((v) => v.id === selectedVehicleId);
  const fitmentStatus = useMemo<"MATCH" | "MISMATCH" | "NONE">(() => {
    if (!currentVehicle) return "NONE";
    const compat = item.compatibleVehicles || [];
    if (compat.length === 0 || compat.includes("ALL") || compat.includes(currentVehicle.id)) {
      return "MATCH";
    }
    return "MISMATCH";
  }, [currentVehicle, item.compatibleVehicles]);

  const saved = isItemSaved(item.id);
  const partsSubtotal = item.partPrice * quantity;
  const laborEstimate = localMode === "INSTALL" ? item.laborPrice : 0;
  const totalEstimate = partsSubtotal + laborEstimate;

  const handleAddToCart = () => {
    setFulfillmentMode(localMode);
    addItem(item, true, quantity);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-6 text-xs text-muted">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{item.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Clean Product Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={activeImage}
              alt={item.name}
              fill
              priority
              className="object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {gallery.slice(0, 4).map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-lg border bg-surface transition ${
                    activeImage === img
                      ? "border-foreground"
                      : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`${item.name} ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: 9-Step Clear Decision Hierarchy */}
        <div className="lg:col-span-6">
          {/* 1. Brand & Product Name */}
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">
            {item.brand}
          </p>
          <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {item.name}
          </h1>

          {/* 2. Price */}
          <div className="mt-4 flex items-baseline gap-3 font-mono tabular-nums">
            <span className="text-3xl font-bold text-foreground">
              {formatTHB(totalEstimate)}
            </span>
            {localMode === "INSTALL" && item.laborPrice > 0 && (
              <span className="text-xs text-muted">
                (รวมค่าแรงติดตั้ง {formatTHB(item.laborPrice)})
              </span>
            )}
          </div>

          {/* 3 & 4. Fitment & Availability */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            {item.stockStatus === "IN_STOCK" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 font-medium text-success">
                <CheckCircle2 className="h-3.5 w-3.5" />
                มีสินค้าพร้อมส่งและพร้อมติดตั้ง
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-warning/10 px-3 py-1 font-medium text-warning">
                <Clock className="h-3.5 w-3.5" />
                Pre-order ประมาณ {item.leadTimeDays || 14} วัน
              </span>
            )}

            {fitmentStatus === "MATCH" && currentVehicle && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 font-medium text-success">
                <CheckCircle2 className="h-3.5 w-3.5" />
                ตรงรุ่น {currentVehicle.make} {currentVehicle.model} ({currentVehicle.chassisCode})
              </span>
            )}
          </div>

          {fitmentStatus === "MISMATCH" && currentVehicle && (
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-warning/40 bg-warning/10 px-3.5 py-2.5 text-xs text-foreground">
              <span className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />
                ไม่ตรงกับรถที่เลือก ({currentVehicle.make} {currentVehicle.model})
              </span>
              <Link
                href={`/shop?vehicle=${encodeURIComponent(currentVehicle.id)}`}
                className="shrink-0 font-semibold text-primary hover:underline"
              >
                ดูรุ่นที่ตรง
              </Link>
            </div>
          )}

          {/* 5. Key Specifications (Concise 3 bullets) */}
          {item.specs.length > 0 && (
            <ul className="mt-5 space-y-1.5 border-y border-border py-4 text-sm text-secondary">
              {item.specs.slice(0, 3).map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          )}

          {/* 6. Fulfillment Options (1 Clean Segmented Toggle) */}
          <div className="mt-5">
            <p className="text-xs font-semibold text-foreground">เลือกรูปแบบรับสินค้า</p>
            <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-surface p-1">
              <button
                type="button"
                onClick={() => setLocalMode("INSTALL")}
                className={`flex items-center justify-center gap-2 rounded-md py-2.5 text-xs font-semibold transition ${
                  localMode === "INSTALL"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Wrench className="h-4 w-4 text-primary" />
                <span>ติดตั้งที่อู่</span>
              </button>
              <button
                type="button"
                onClick={() => setLocalMode("DELIVERY")}
                className={`flex items-center justify-center gap-2 rounded-md py-2.5 text-xs font-semibold transition ${
                  localMode === "DELIVERY"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Truck className="h-4 w-4 text-primary" />
                <span>จัดส่งถึงบ้าน</span>
              </button>
            </div>
            <p className="mt-2 text-xs text-muted">
              {localMode === "INSTALL"
                ? `ติดตั้งโดยช่าง Ackermann (~${item.installHours || 2} ชม.) จ่ายมัดจำล็อกคิวและจ่ายส่วนที่เหลือวันรับรถ`
                : "จัดส่งทั่วประเทศ ไม่มีค่าแรงติดตั้ง"}
            </p>
          </div>

          {/* 7. Quantity */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-foreground">จำนวน</span>
              <div className="inline-flex items-center rounded-lg border border-border bg-background">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="ลดจำนวน"
                  className="inline-flex h-10 w-10 items-center justify-center text-muted hover:text-foreground"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center font-mono text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="เพิ่มจำนวน"
                  className="inline-flex h-10 w-10 items-center justify-center text-muted hover:text-foreground"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {wheelOrTire && (
              <div className="flex items-center gap-1.5">
                {[1, 2, 4].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuantity(preset)}
                    className={`h-8 rounded-full px-3 text-xs font-medium transition ${
                      quantity === preset
                        ? "bg-foreground text-background"
                        : "bg-surface text-muted hover:text-foreground"
                    }`}
                  >
                    {preset === 4 ? "4 ชิ้น (1 ชุด)" : `${preset} ชิ้น`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 8. 1 Clear Primary CTA + LINE Consult + Save */}
          <div className="mt-6 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>เพิ่มลงตะกร้า</span>
            </button>

            <button
              type="button"
              onClick={() => toggleSavedItem(item)}
              aria-label="บันทึกสินค้า"
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition ${
                saved
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>

          <a
            href="https://line.me"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface text-xs font-semibold text-foreground transition hover:border-foreground/40"
          >
            <MessageCircle className="h-4 w-4 text-primary" />
            <span>ยังไม่แน่ใจเรื่อง Fitment? สอบถามช่างผ่าน LINE</span>
          </a>

          {/* 9. Detailed Technical Info & Warranty (Clean Accordions) */}
          <div className="mt-8 divide-y divide-border border-t border-border">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === "SPECS" ? null : "SPECS")
                }
                className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-foreground"
              >
                <span>รายละเอียดทางเทคนิคทั้งหมด</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted transition ${
                    openAccordion === "SPECS" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "SPECS" && (
                <div className="pb-4 text-xs leading-relaxed text-muted">
                  <ul className="space-y-1.5">
                    {item.specs.map((spec, idx) => (
                      <li key={idx}>• {spec}</li>
                    ))}
                  </ul>
                  <p className="mt-3 font-mono text-[11px] text-muted">
                    รหัสสินค้า: {item.sku}
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === "WARRANTY" ? null : "WARRANTY")
                }
                className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-foreground"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-success" />
                  <span>การรับประกันสินค้าและงานติดตั้ง</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted transition ${
                    openAccordion === "WARRANTY" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "WARRANTY" && (
                <p className="pb-4 text-xs leading-relaxed text-muted">
                  รับประกันสินค้าแท้จากผู้ผลิตและงานติดตั้งโดยทีมช่าง Ackermann Garage นาน{" "}
                  <strong className="text-foreground">{item.warrantyMonths} เดือน</strong> หรือ{" "}
                  <strong className="text-foreground">
                    {item.warrantyKm.toLocaleString("en-US")} กม.
                  </strong>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="font-mono tabular-nums">
            <p className="text-[11px] text-muted">
              {localMode === "INSTALL" ? "รวมติดตั้ง" : "จัดส่งถึงบ้าน"}
            </p>
            <p className="text-lg font-bold text-foreground">{formatTHB(totalEstimate)}</p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex h-11 flex-1 max-w-[200px] items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>เพิ่มลงตะกร้า</span>
          </button>
        </div>
      </div>
    </div>
  );
}
