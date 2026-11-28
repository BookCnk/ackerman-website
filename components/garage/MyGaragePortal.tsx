"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CarFront,
  ClipboardList,
  Heart,
  Plus,
  Search,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { EmptyState } from "@/components/ui/Primitives";
import { useBooking } from "@/components/booking/BookingContext";
import {
  ErpBookingRecord,
  VEHICLES,
  formatTHB,
} from "@/lib/mock-erp-data";
import { formatDateTH } from "@/lib/format";

type SimpleGarageTab = "VEHICLES" | "ORDERS" | "SAVED";

const STAGE_LABELS: Record<number, string> = {
  1: "ยืนยันคิวและเตรียมอะไหล่",
  2: "กำลังดำเนินการในช่องซ่อม",
  3: "ตั้งศูนย์ 3D และตรวจเช็คคุณภาพ",
  4: "พร้อมส่งมอบรถ",
};

export default function MyGaragePortal() {
  const router = useRouter();
  const {
    bookings,
    deliveryOrders,
    savedItems,
    toggleSavedItem,
    myVehicles,
    addMyVehicle,
    removeMyVehicle,
    setPrimaryVehicle,
    setSelectedVehicleId,
  } = useBooking();

  const [activeTab, setActiveTab] = useState<SimpleGarageTab>("VEHICLES");
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Booking lookup
  const [lookupNo, setLookupNo] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookedUpBooking, setLookedUpBooking] = useState<ErpBookingRecord | null>(null);

  // Add vehicle modal state
  const [vehMake, setVehMake] = useState("");
  const [vehModel, setVehModel] = useState("");
  const [vehChassis, setVehChassis] = useState("");
  const [vehYear, setVehYear] = useState("2024");
  const [vehPlate, setVehPlate] = useState("");

  const handleLookupBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = lookupNo.trim();
    if (!clean) return;
    setLookupLoading(true);
    setLookupError(null);
    setLookedUpBooking(null);

    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.booking) {
        setLookupError(`ไม่พบหมายเลขการจอง "${clean}"`);
      } else {
        setLookedUpBooking(data.booking as ErpBookingRecord);
      }
    } catch {
      setLookupError("ไม่สามารถตรวจสอบสถานะได้ในขณะนี้ กรุณาลองใหม่");
    } finally {
      setLookupLoading(false);
    }
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehMake.trim() || !vehModel.trim()) return;
    const matchedPreset = VEHICLES.find(
      (v) =>
        v.make.toLowerCase() === vehMake.trim().toLowerCase() &&
        v.chassisCode.toLowerCase() === vehChassis.trim().toLowerCase()
    );
    addMyVehicle({
      vehicleId: matchedPreset?.id,
      make: vehMake.trim(),
      model: vehModel.trim(),
      chassisCode: vehChassis.trim().toUpperCase() || "-",
      year: vehYear.trim() || "2024",
      licensePlate: vehPlate.trim() || "-",
    });
    setVehMake("");
    setVehModel("");
    setVehChassis("");
    setVehPlate("");
    setAddModalOpen(false);
  };

  const TABS: { id: SimpleGarageTab; label: string; icon: typeof CarFront; count: number }[] = [
    { id: "VEHICLES", label: "รถของฉัน", icon: CarFront, count: myVehicles.length },
    {
      id: "ORDERS",
      label: "คิวติดตั้ง & คำสั่งซื้อ",
      icon: ClipboardList,
      count: bookings.length + deliveryOrders.length,
    },
    { id: "SAVED", label: "สินค้าที่บันทึกไว้", icon: Heart, count: savedItems.length },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Clean 3-Tab Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-border pb-4 no-scrollbar">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                active
                  ? "bg-foreground text-background"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] opacity-75">({tab.count})</span>
            </button>
          );
        })}
      </div>

      {/* PART 1: MY VEHICLES */}
      {activeTab === "VEHICLES" && (
        <div className="mt-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-lg font-bold text-foreground">รถในโรงรถของคุณ</h2>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition hover:bg-primary-hover"
            >
              <Plus className="h-4 w-4" />
              <span>เพิ่มรถ</span>
            </button>
          </div>

          {myVehicles.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                icon={CarFront}
                title="ยังไม่มีรถที่บันทึกไว้"
                description="เพิ่มรุ่นรถของคุณเพื่อให้ระบบช่วยกรองอะไหล่ช่วงล่าง ล้อ และเบรกที่ตรงรุ่นได้ในคลิกเดียว"
                actionLabel="เพิ่มรถคันแรก"
                onAction={() => setAddModalOpen(true)}
              />
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {myVehicles.map((v) => (
                <div
                  key={v.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-semibold text-primary">
                        {v.chassisCode} · ปี {v.year}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                        {v.make} {v.model}
                      </h3>
                      <p className="mt-1 text-xs text-muted">ทะเบียน: {v.licensePlate}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMyVehicle(v.id)}
                      aria-label="ลบรถ"
                      className="text-muted hover:text-primary"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setPrimaryVehicle(v.id);
                      if (v.vehicleId) {
                        setSelectedVehicleId(v.vehicleId);
                        router.push(`/shop?vehicle=${encodeURIComponent(v.vehicleId)}`);
                      } else {
                        router.push(`/shop?q=${encodeURIComponent(`${v.make} ${v.model}`)}`);
                      }
                    }}
                    className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-lg bg-foreground text-xs font-semibold text-background transition hover:opacity-90"
                  >
                    ดูอะไหล่ตรงรุ่นนี้
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PART 2: BOOKINGS & ORDERS + LIVE LOOKUP */}
      {activeTab === "ORDERS" && (
        <div className="mt-6 space-y-6">
          {/* Quick Lookup by Booking No */}
          <form
            onSubmit={handleLookupBooking}
            className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface p-4 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={lookupNo}
                onChange={(e) => setLookupNo(e.target.value)}
                placeholder="ค้นหาสถานะงานซ่อมด้วยหมายเลขการจอง (เช่น BK-20261028-042)"
                className="h-11 w-full rounded-lg border border-border bg-background pr-4 pl-10 text-sm text-foreground focus:border-foreground focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="h-11 shrink-0 rounded-lg bg-primary px-6 text-sm font-semibold text-white disabled:opacity-50"
            >
              {lookupLoading ? "กำลังค้นหา..." : "เช็คสถานะ"}
            </button>
          </form>

          {lookupError && (
            <p className="rounded-lg bg-primary/10 px-4 py-3 text-xs text-primary">
              {lookupError}
            </p>
          )}

          {lookedUpBooking && (
            <div className="rounded-xl border border-primary/40 bg-background p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-bold text-primary">
                    {lookedUpBooking.bookingNo}
                  </p>
                  <p className="mt-0.5 font-heading text-base font-bold text-foreground">
                    {lookedUpBooking.vehicleLabel} ({lookedUpBooking.licensePlate})
                  </p>
                </div>
                <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                  {STAGE_LABELS[lookedUpBooking.repairStage] || "กำลังดำเนินการ"}
                </span>
              </div>
              <p className="mt-2 text-xs text-muted">
                วันนัดหมาย: {formatDateTH(lookedUpBooking.appointmentDate)} · ยอดรวม{" "}
                {formatTHB(lookedUpBooking.grandTotal)}
              </p>
            </div>
          )}

          {/* Bookings List */}
          <div className="space-y-3">
            {bookings.map((b) => (
              <div
                key={b.bookingNo}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary">
                      {b.bookingNo}
                    </span>
                    <span className="rounded-full bg-background px-2.5 py-0.5 text-[11px] font-medium text-foreground border border-border">
                      {STAGE_LABELS[b.repairStage] || "ยืนยันคิวแล้ว"}
                    </span>
                  </div>
                  <p className="mt-1.5 font-heading text-base font-semibold text-foreground">
                    {b.vehicleLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    นัดวันที่ {formatDateTH(b.appointmentDate)} ·{" "}
                    {b.items.map((i) => i.name).join(", ")}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold text-foreground tabular-nums">
                    {formatTHB(b.grandTotal)}
                  </span>
                  <Link
                    href={`/track/${encodeURIComponent(b.bookingNo)}`}
                    className="rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:border-foreground/40"
                  >
                    ดูสถานะ
                  </Link>
                </div>
              </div>
            ))}

            {deliveryOrders.map((ord) => (
              <div
                key={ord.orderNo}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary">
                      {ord.orderNo}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted border border-border">
                      <Truck className="h-3 w-3" /> จัดส่งถึงบ้าน
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    วันที่สั่ง {ord.createdAt} · {ord.shippingAddress}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-foreground tabular-nums">
                  {formatTHB(ord.grandTotal)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PART 3: SAVED PRODUCTS */}
      {activeTab === "SAVED" && (
        <div className="mt-6">
          {savedItems.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="ยังไม่มีสินค้าที่บันทึกไว้"
              description="กดไอคอนรูปหัวใจบนสินค้าที่คุณสนใจ เพื่อกลับมาดูภายหลังได้ง่าย ๆ"
              actionLabel="ไปเลือกดูสินค้า"
              actionHref="/shop"
            />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {savedItems.map((item) => (
                <article
                  key={item.id}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-background"
                >
                  <Link
                    href={`/shop/${encodeURIComponent(item.id)}`}
                    className="relative aspect-[4/3] w-full bg-surface"
                  >
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSavedItem(item)}
                    aria-label="นำออก"
                    className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-primary"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                  </button>
                  <Link
                    href={`/shop/${encodeURIComponent(item.id)}`}
                    className="flex flex-1 flex-col justify-between p-4"
                  >
                    <div>
                      <p className="text-[11px] text-muted uppercase">{item.brand}</p>
                      <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground group-hover:text-primary">
                        {item.name}
                      </h3>
                    </div>
                    <p className="mt-3 font-mono text-sm font-bold text-foreground tabular-nums">
                      {formatTHB(item.partPrice)}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Small Clean Modal: Add Vehicle */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setAddModalOpen(false)}
        >
          <form
            onSubmit={handleAddVehicle}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-2xl border border-border bg-background p-6 shadow-2xl sm:max-w-md sm:rounded-xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-heading text-lg font-bold text-foreground">เพิ่มรถของคุณ</h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface text-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={vehMake}
                  onChange={(e) => setVehMake(e.target.value)}
                  placeholder="ยี่ห้อ เช่น BMW *"
                  className="h-11 rounded-lg border border-border bg-surface px-3 text-sm"
                />
                <input
                  type="text"
                  required
                  value={vehModel}
                  onChange={(e) => setVehModel(e.target.value)}
                  placeholder="รุ่น เช่น M3 *"
                  className="h-11 rounded-lg border border-border bg-surface px-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={vehChassis}
                  onChange={(e) => setVehChassis(e.target.value)}
                  placeholder="รหัสตัวถัง เช่น G80"
                  className="h-11 rounded-lg border border-border bg-surface px-3 font-mono text-sm"
                />
                <input
                  type="text"
                  value={vehYear}
                  onChange={(e) => setVehYear(e.target.value)}
                  placeholder="ปี เช่น 2024"
                  className="h-11 rounded-lg border border-border bg-surface px-3 font-mono text-sm"
                />
              </div>
              <input
                type="text"
                value={vehPlate}
                onChange={(e) => setVehPlate(e.target.value)}
                placeholder="ทะเบียนรถ (ไม่บังคับ)"
                className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white"
            >
              บันทึกรถ
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
