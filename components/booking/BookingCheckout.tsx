"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  QrCode,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";
import {
  DeliveryOrderRecord,
  useBooking,
} from "@/components/booking/BookingContext";
import { useAuth } from "@/components/auth/AuthContext";
import { ErpBookingRecord, VEHICLES, formatTHB } from "@/lib/mock-erp-data";
import { formatDateTH, formatDateTimeTH } from "@/lib/format";

type ViewState = "CHOOSER" | "SERVICE_WIZARD" | "CART_CHECKOUT";

const SERVICE_PACKAGES = [
  {
    id: "svc-chassis-24",
    sku: "SVC-CHASSIS-24",
    name: "ตรวจเช็คช่วงล่างและระบบเบรก 24 จุด",
    laborPrice: 0,
    duration: "45 นาที",
    note: "ตรวจเช็คฟรี พร้อมคำแนะนำจากช่างเฉพาะทาง",
  },
  {
    id: "svc-align-3d",
    sku: "SVC-ALIGN-3D",
    name: "ตั้งศูนย์ 3D ความละเอียดสูง",
    laborPrice: 2500,
    duration: "1.5 ชม.",
    note: "ปรับ Camber / Caster / Toe แม่นยำตามสเปกรถ",
  },
  {
    id: "svc-corner-balance",
    sku: "SVC-CORNER-BAL",
    name: "เซ็ตอัพโช๊คอัพ & Corner Balance",
    laborPrice: 4500,
    duration: "3 ชม.",
    note: "ปรับความสูง ค่าหนืด และชั่งบาลานซ์ 4 ล้อ",
  },
  {
    id: "svc-brake-fluid",
    sku: "SVC-BRAKE-BLEED",
    name: "เปลี่ยนและไล่น้ำมันเบรกเกรด Motorsport",
    laborPrice: 2800,
    duration: "1.5 ชม.",
    note: "ไล่ลมระบบเบรก 4 ล้อและตรวจเช็คผ้าเบรก/จานเบรก",
  },
];

const TIME_SLOTS = [
  "ช่วงเช้า (09.00 - 12.00 น.)",
  "ช่วงบ่าย (13.00 - 16.00 น.)",
  "ช่วงเย็น (16.00 - 18.30 น.)",
];

function getMinDateISO(leadDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + Math.max(1, leadDays));
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function BookingCheckout() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const {
    cartEntries,
    fulfillmentMode,
    setFulfillmentMode,
    selectedVehicleId,
    clearItems,
    addBookingRecord,
    addDeliveryOrder,
    myVehicles,
  } = useBooking();

  const [view, setView] = useState<ViewState>("CHOOSER");
  const [serviceStep, setServiceStep] = useState<1 | 2 | 3>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICE_PACKAGES[0].id);

  // Customer & Vehicle
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerPhone, setCustomerPhone] = useState(user?.phone || "");
  const [licensePlate, setLicensePlate] = useState(
    myVehicles[0]?.licensePlate || user?.licensePlates?.[0] || ""
  );
  const [vehicleLabel, setVehicleLabel] = useState(() => {
    const v = VEHICLES.find((x) => x.id === selectedVehicleId);
    if (v) return `${v.make} ${v.model} (${v.chassisCode})`;
    if (myVehicles[0]) {
      return `${myVehicles[0].make} ${myVehicles[0].model} (${myVehicles[0].chassisCode})`;
    }
    return "";
  });

  // Delivery Address
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingProvince, setShippingProvince] = useState("");
  const [shippingPostal, setShippingPostal] = useState("");

  // Schedule & Payment
  const maxLeadTimeDays = useMemo(() => {
    if (view !== "CART_CHECKOUT" || fulfillmentMode !== "INSTALL") return 0;
    return cartEntries.reduce(
      (max, e) =>
        Math.max(max, e.item.stockStatus === "PRE_ORDER" ? e.item.leadTimeDays || 14 : 0),
      0
    );
  }, [cartEntries, view, fulfillmentMode]);

  const minDateISO = useMemo(() => getMinDateISO(maxLeadTimeDays), [maxLeadTimeDays]);
  const [appointmentDate, setAppointmentDate] = useState<string>(() => getMinDateISO(1));
  const [appointmentSlot, setAppointmentSlot] = useState<string>(TIME_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<"PROMPTPAY_QR" | "CREDIT_CARD">(
    "PROMPTPAY_QR"
  );

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<ErpBookingRecord | null>(null);
  const [confirmedDelivery, setConfirmedDelivery] = useState<DeliveryOrderRecord | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Route query sync
  useEffect(() => {
    const qMode = searchParams.get("mode")?.toLowerCase();
    if (qMode === "service") {
      setView("SERVICE_WIZARD");
      setServiceStep(1);
    } else if (qMode === "delivery") {
      setFulfillmentMode("DELIVERY");
      setView("CART_CHECKOUT");
    } else if (qMode === "install") {
      setFulfillmentMode("INSTALL");
      setView("CART_CHECKOUT");
    } else {
      setView("CHOOSER");
    }
  }, [searchParams, setFulfillmentMode]);

  useEffect(() => {
    if (appointmentDate < minDateISO) {
      setAppointmentDate(minDateISO);
    }
  }, [minDateISO, appointmentDate]);

  const selectedService =
    SERVICE_PACKAGES.find((s) => s.id === selectedServiceId) || SERVICE_PACKAGES[0];

  const partsSubtotal = cartEntries.reduce(
    (sum, e) => sum + e.item.partPrice * e.quantity,
    0
  );
  const laborSubtotal =
    fulfillmentMode === "INSTALL"
      ? cartEntries.reduce((sum, e) => sum + e.item.laborPrice, 0)
      : 0;
  const shippingFee = fulfillmentMode === "DELIVERY" && cartEntries.length > 0 ? 350 : 0;
  const cartGrandTotal = partsSubtotal + laborSubtotal + shippingFee;
  const hasPreOrder = cartEntries.some((e) => e.item.stockStatus === "PRE_ORDER");
  const depositAmount =
    fulfillmentMode === "INSTALL"
      ? hasPreOrder
        ? Math.round(partsSubtotal * 0.5)
        : Math.min(2000, partsSubtotal)
      : cartGrandTotal;
  const remainingBalance = Math.max(0, cartGrandTotal - depositAmount);

  const submitBookingOrOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg("กรุณากรอกชื่อและเบอร์โทรศัพท์สำหรับติดต่อกลับ");
      return;
    }

    setSubmitting(true);

    try {
      // Delivery Checkout
      if (view === "CART_CHECKOUT" && fulfillmentMode === "DELIVERY") {
        if (!shippingAddress.trim() || !shippingProvince.trim()) {
          setErrorMsg("กรุณากรอกที่อยู่จัดส่งและจังหวัด");
          setSubmitting(false);
          return;
        }
        const now = new Date();
        const orderNo = `ORD-${now.getFullYear()}${String(now.getMonth() + 1).padStart(
          2,
          "0"
        )}${String(now.getDate()).padStart(2, "0")}-${Math.floor(100 + Math.random() * 900)}`;

        const order: DeliveryOrderRecord = {
          orderNo,
          createdAt: formatDateTimeTH(now),
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          shippingAddress: `${shippingAddress.trim()} ${shippingProvince.trim()} ${shippingPostal.trim()}`.trim(),
          paymentMethod,
          items: cartEntries.map(({ item, quantity }) => ({
            id: item.id,
            sku: item.sku,
            name: item.name,
            unitPrice: item.partPrice,
            quantity,
            stockStatus: item.stockStatus,
          })),
          subtotal: partsSubtotal,
          shippingFee,
          grandTotal: cartGrandTotal,
          status: "DEMO_CONFIRMED",
          isDemoMode: true,
        };

        addDeliveryOrder(order);
        clearItems();
        setConfirmedDelivery(order);
        setSubmitting(false);
        return;
      }

      // Service Wizard OR Install Checkout -> Real Hold + Webhook API
      const isService = view === "SERVICE_WIZARD";
      if (!vehicleLabel.trim()) {
        setErrorMsg("กรุณาระบุรุ่นรถของคุณ");
        setSubmitting(false);
        return;
      }

      const webhookItems = isService
        ? [
            {
              sku: selectedService.sku,
              name: selectedService.name,
              partPrice: 0,
              laborPrice: selectedService.laborPrice,
              stockStatus: "SERVICE_ONLY" as const,
            },
          ]
        : cartEntries.map(({ item, quantity }) => ({
            sku: item.sku,
            name: quantity > 1 ? `${item.name} (x${quantity})` : item.name,
            partPrice: item.partPrice * quantity,
            laborPrice: item.laborPrice,
            stockStatus: item.stockStatus,
          }));

      let holdToken: string | undefined;
      try {
        const holdRes = await fetch("/api/bookings/hold", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            appointmentDate,
            appointmentSlot,
            items: webhookItems.map((i) => ({ sku: i.sku, qty: 1 })),
          }),
        });
        if (holdRes.ok) {
          const holdData = await holdRes.json();
          if (holdData?.holdToken) holdToken = holdData.holdToken;
        }
      } catch {
        // Non-blocking
      }

      const payload = {
        holdToken,
        bookingMode: isService ? ("PAY_AT_SHOP" as const) : ("PAID_GATEWAY" as const),
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        licensePlate: licensePlate.trim() || "ยังไม่ระบุ",
        vehicleLabel: vehicleLabel.trim(),
        appointmentDate,
        appointmentSlot,
        paymentMethod,
        items: webhookItems,
        partsTotal: isService ? 0 : partsSubtotal,
        laborTotal: isService ? selectedService.laborPrice : laborSubtotal,
        grandTotal: isService ? selectedService.laborPrice : cartGrandTotal,
        depositPaid: isService ? 0 : depositAmount,
        remainingBalance: isService ? selectedService.laborPrice : remainingBalance,
      };

      let res = await fetch("/api/erp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 403 && payload.bookingMode === "PAID_GATEWAY") {
        res = await fetch("/api/erp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            bookingMode: "PAY_AT_SHOP",
            depositPaid: 0,
            remainingBalance: payload.grandTotal,
          }),
        });
      }

      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.booking) {
        throw new Error(data?.error || "ไม่สามารถบันทึกการจองได้ กรุณาลองใหม่อีกครั้ง");
      }

      const record = data.booking as ErpBookingRecord;
      addBookingRecord(record);
      if (!isService) clearItems();
      setConfirmedBooking(record);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "เกิดข้อผิดพลาด กรุณาลองใหม่");
    } finally {
      setSubmitting(false);
    }
  };

  // Confirmation: Booking
  if (confirmedBooking) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">
            ยืนยันการจองคิวเรียบร้อยแล้ว
          </h2>
          <p className="mt-1 text-sm text-muted">
            เก็บหมายเลขการจองนี้ไว้สำหรับตรวจสอบสถานะงานซ่อมได้ตลอดเวลา
          </p>

          <div className="mt-6 space-y-2.5 rounded-xl bg-surface p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">หมายเลขการจอง</span>
              <span className="font-mono font-bold text-primary">{confirmedBooking.bookingNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">วันเวลานัดหมาย</span>
              <span className="font-medium text-foreground">
                {formatDateTH(confirmedBooking.appointmentDate)} · {confirmedBooking.appointmentSlot}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">รถยนต์</span>
              <span className="font-medium text-foreground">{confirmedBooking.vehicleLabel}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2.5">
              <span className="text-muted">ยอดรวมประเมิน</span>
              <span className="font-mono font-bold text-foreground">
                {formatTHB(confirmedBooking.grandTotal)}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/track/${encodeURIComponent(confirmedBooking.bookingNo)}`}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white"
            >
              ติดตามสถานะคิว
            </Link>
            <Link
              href="/garage"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-surface text-sm font-medium text-foreground"
            >
              ไปที่ My Garage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation: Delivery Order
  if (confirmedDelivery) {
    const summaryText = [
      `คำสั่งซื้อ Ackermann Garage (${confirmedDelivery.orderNo})`,
      `ผู้รับ: ${confirmedDelivery.customerName} (${confirmedDelivery.customerPhone})`,
      `ที่อยู่: ${confirmedDelivery.shippingAddress}`,
      ...confirmedDelivery.items.map(
        (i) => `- ${i.name} x${i.quantity} = ${formatTHB(i.unitPrice * i.quantity)}`
      ),
      `ยอดรวม: ${formatTHB(confirmedDelivery.grandTotal)}`,
    ].join("\n");

    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
            <Truck className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">
            ได้รับคำสั่งซื้อของคุณแล้ว
          </h2>
          <p className="mt-1 text-sm text-muted">
            ทีมงานจะติดต่อยืนยันสต็อกและแจ้งเลขพัสดุให้คุณทางโทรศัพท์หรือ LINE
          </p>

          <div className="mt-6 space-y-2 rounded-xl bg-surface p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">เลขที่คำสั่งซื้อ</span>
              <span className="font-mono font-bold text-primary">{confirmedDelivery.orderNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">วันที่สั่งซื้อ</span>
              <span className="text-foreground">{confirmedDelivery.createdAt}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="text-muted">ยอดรวมสุทธิ</span>
              <span className="font-mono font-bold text-foreground">
                {formatTHB(confirmedDelivery.grandTotal)}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(summaryText);
                setCopiedSummary(true);
                setTimeout(() => setCopiedSummary(false), 2500);
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white"
            >
              <Copy className="h-4 w-4" />
              <span>{copiedSummary ? "คัดลอกแล้ว" : "คัดลอกสรุปส่ง LINE ร้าน"}</span>
            </button>
            <Link
              href="/garage"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-surface text-sm font-medium text-foreground"
            >
              ดูประวัติคำสั่งซื้อ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // VIEW 1: GUIDED ENTRY (1 simple question, 2 clear cards)
  if (view === "CHOOSER") {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            วันนี้คุณต้องการทำรายการแบบไหน?
          </h2>
          <p className="mt-2 text-sm text-muted">
            เลือกหัวข้อที่ตรงกับความต้องการของคุณ เพื่อเข้าสู่ขั้นตอนที่สั้นและง่ายที่สุด
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setServiceStep(1);
              setView("SERVICE_WIZARD");
            }}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 text-left transition hover:border-foreground/40 hover:shadow-sm"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-primary border border-border">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                จองบริการอู่ (ไม่ต้องซื้อสินค้า)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                ตรวจเช็คช่วงล่าง 24 จุด (ฟรี), ตั้งศูนย์ 3D, เซ็ตอัพโช๊คอัพ Corner Balance หรือเปลี่ยนน้ำมันเบรก
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              <span>เริ่มจองบริการ (3 ขั้นตอนง่าย ๆ)</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setView("CART_CHECKOUT")}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 text-left transition hover:border-foreground/40 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-primary border border-border">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                {cartEntries.length > 0 && (
                  <span className="rounded-full bg-primary px-3 py-1 font-mono text-xs font-semibold text-white">
                    {cartEntries.length} รายการในตะกร้า
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                ดำเนินการรายการในตะกร้าสินค้า
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                เลือกได้ว่าจะเข้ามาติดตั้งอะไหล่ที่อู่ Ackermann (จ่ายมัดจำล็อกคิว) หรือสั่งจัดส่งถึงบ้านทั่วประเทศ
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              <span>
                {cartEntries.length > 0 ? "ไปที่หน้าสรุปและยืนยันรายการ" : "ดูตะกร้า / เลือกสินค้า"}
              </span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>
      </div>
    );
  }

  // VIEW 2: 3-STEP SERVICE WIZARD (Simple, clean, zero ERP feel)
  if (view === "SERVICE_WIZARD") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <button
          type="button"
          onClick={() => setView("CHOOSER")}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>เปลี่ยนประเภทรายการ</span>
        </button>

        {/* Simple 3-Step Indicator */}
        <div className="mb-6 grid grid-cols-3 gap-2 text-xs">
          {[
            { step: 1, label: "1. เลือกบริการ" },
            { step: 2, label: "2. รถ & วันนัด" },
            { step: 3, label: "3. ยืนยันคิว" },
          ].map((s) => (
            <div
              key={s.step}
              className={`rounded-lg px-3 py-2 text-center font-medium ${
                serviceStep === s.step
                  ? "bg-foreground text-background"
                  : serviceStep > s.step
                  ? "bg-success/10 text-success"
                  : "bg-surface text-muted"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>

        <form
          onSubmit={submitBookingOrOrder}
          className="rounded-2xl border border-border bg-background p-6 shadow-xs"
        >
          {serviceStep === 1 && (
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                เลือกบริการที่ต้องการ
              </h2>
              <div className="mt-4 space-y-2.5">
                {SERVICE_PACKAGES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedServiceId(svc.id)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition ${
                      selectedServiceId === svc.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-surface hover:border-foreground/30"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">{svc.name}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {svc.note} · ใช้เวลาประมาณ {svc.duration}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-bold text-foreground">
                      {svc.laborPrice === 0 ? "ฟรี" : formatTHB(svc.laborPrice)}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setServiceStep(2)}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white"
              >
                <span>ถัดไป: ระบุรถและวันนัดหมาย</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {serviceStep === 2 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground">
                ระบุรถและวันเวลาที่สะดวก
              </h2>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">รุ่นรถของคุณ *</label>
                <input
                  type="text"
                  required
                  value={vehicleLabel}
                  onChange={(e) => setVehicleLabel(e.target.value)}
                  placeholder="เช่น BMW M3 G80, Porsche 911"
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground focus:border-foreground focus:bg-background focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">
                  ทะเบียนรถ (ไม่บังคับ)
                </label>
                <input
                  type="text"
                  value={licensePlate}
                  onChange={(e) => setLicensePlate(e.target.value)}
                  placeholder="เช่น 3ขฬ 9911 กรุงเทพฯ"
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground focus:border-foreground focus:bg-background focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted">
                    วันที่นัด ({formatDateTH(appointmentDate)})
                  </label>
                  <input
                    type="date"
                    min={minDateISO}
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-foreground"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted">ช่วงเวลา</label>
                  <select
                    value={appointmentSlot}
                    onChange={(e) => setAppointmentSlot(e.target.value)}
                    className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setServiceStep(1)}
                  className="h-12 flex-1 rounded-lg border border-border bg-surface text-sm font-medium text-foreground"
                >
                  ย้อนกลับ
                </button>
                <button
                  type="button"
                  onClick={() => setServiceStep(3)}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white"
                >
                  <span>ถัดไป</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {serviceStep === 3 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground">
                ข้อมูลติดต่อและยืนยันคิว
              </h2>

              <div className="rounded-xl bg-surface p-4 text-xs space-y-1.5">
                <p className="font-semibold text-foreground">{selectedService.name}</p>
                <p className="text-muted">
                  รถ: {vehicleLabel || "-"} · วันนัด: {formatDateTH(appointmentDate)} ({appointmentSlot})
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">ชื่อ-นามสกุล *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="ชื่อสำหรับติดต่อกลับ"
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">เบอร์โทรศัพท์ *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="08x-xxx-xxxx"
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-foreground"
                />
              </div>

              {errorMsg && (
                <p className="flex items-center gap-2 rounded-lg bg-primary/10 px-3.5 py-2.5 text-xs text-primary">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </p>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setServiceStep(2)}
                  className="h-12 w-32 rounded-lg border border-border bg-surface text-sm font-medium text-foreground"
                >
                  ย้อนกลับ
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white disabled:opacity-50"
                >
                  {submitting ? "กำลังบันทึกคิว..." : "ยืนยันการจองคิว"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    );
  }

  // VIEW 3: CLEAN CART CHECKOUT (Install at Workshop vs Delivery)
  if (cartEntries.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <div className="rounded-2xl border border-border bg-surface p-8">
          <ShoppingBag className="mx-auto h-8 w-8 text-muted" />
          <h2 className="mt-4 font-heading text-xl font-bold text-foreground">
            ยังไม่มีสินค้าในตะกร้า
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            เลือกชมสินค้าจากหน้า Shop ก่อน หรือจองบริการตรวจเช็คช่วงล่างล้วนได้ทันที
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-white"
            >
              ไปเลือกสินค้าใน Shop
            </Link>
            <button
              type="button"
              onClick={() => setView("SERVICE_WIZARD")}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-medium text-foreground"
            >
              จองบริการอู่แทน
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => setView("CHOOSER")}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>กลับไปเลือกประเภทรายการ</span>
      </button>

      <form onSubmit={submitBookingOrOrder} className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Mode Toggle */}
          <div className="rounded-2xl border border-border bg-background p-5">
            <h2 className="font-heading text-base font-bold text-foreground">
              1. เลือกรูปแบบรับสินค้า
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-surface p-1">
              <button
                type="button"
                onClick={() => setFulfillmentMode("INSTALL")}
                className={`flex items-center justify-center gap-2 rounded-md py-3 text-xs font-semibold transition ${
                  fulfillmentMode === "INSTALL"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Wrench className="h-4 w-4 text-primary" />
                <span>ติดตั้งที่อู่ Ackermann</span>
              </button>
              <button
                type="button"
                onClick={() => setFulfillmentMode("DELIVERY")}
                className={`flex items-center justify-center gap-2 rounded-md py-3 text-xs font-semibold transition ${
                  fulfillmentMode === "DELIVERY"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Truck className="h-4 w-4 text-primary" />
                <span>จัดส่งถึงบ้านทั่วประเทศ</span>
              </button>
            </div>
          </div>

          {/* Customer + Vehicle or Shipping */}
          <div className="rounded-2xl border border-border bg-background p-5 space-y-4">
            <h2 className="font-heading text-base font-bold text-foreground">
              2. {fulfillmentMode === "INSTALL" ? "ข้อมูลติดต่อ รถยนต์ และวันนัด" : "ข้อมูลผู้รับและที่อยู่จัดส่ง"}
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="ชื่อ-นามสกุล *"
                className="h-11 rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="เบอร์โทรศัพท์ *"
                className="h-11 rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-foreground"
              />
            </div>

            {fulfillmentMode === "INSTALL" ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={vehicleLabel}
                    onChange={(e) => setVehicleLabel(e.target.value)}
                    placeholder="รุ่นรถ เช่น BMW M2 G87 *"
                    className="h-11 rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
                  />
                  <input
                    type="text"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    placeholder="ทะเบียนรถ (ไม่บังคับ)"
                    className="h-11 rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
                  />
                </div>

                {maxLeadTimeDays > 0 && (
                  <p className="flex items-center gap-2 rounded-lg bg-warning/10 px-3.5 py-2.5 text-xs text-foreground">
                    <Clock className="h-4 w-4 shrink-0 text-warning" />
                    <span>
                      มีสินค้า Pre-order วันนัดเร็วที่สุดคือ {formatDateTH(minDateISO)}
                    </span>
                  </p>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-muted">
                      วันที่นัด ({formatDateTH(appointmentDate)})
                    </label>
                    <input
                      type="date"
                      min={minDateISO}
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">ช่วงเวลา</label>
                    <select
                      value={appointmentSlot}
                      onChange={(e) => setAppointmentSlot(e.target.value)}
                      className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <textarea
                  rows={2}
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="ที่อยู่จัดส่ง (บ้านเลขที่ / ถนน / แขวง / เขต) *"
                  className="w-full rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={shippingProvince}
                    onChange={(e) => setShippingProvince(e.target.value)}
                    placeholder="จังหวัด *"
                    className="h-11 rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
                  />
                  <input
                    type="text"
                    value={shippingPostal}
                    onChange={(e) => setShippingPostal(e.target.value)}
                    placeholder="รหัสไปรษณีย์"
                    className="h-11 rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-foreground"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="rounded-2xl border border-border bg-background p-5">
            <h2 className="font-heading text-base font-bold text-foreground">
              3. ช่องทางชำระเงิน
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("PROMPTPAY_QR")}
                className={`flex items-center gap-2.5 rounded-lg border p-3.5 text-xs font-semibold transition ${
                  paymentMethod === "PROMPTPAY_QR"
                    ? "border-primary bg-primary/5 text-foreground"
                    : "border-border bg-surface text-muted"
                }`}
              >
                <QrCode className="h-4 w-4 text-primary" />
                <span>PromptPay QR</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("CREDIT_CARD")}
                className={`flex items-center gap-2.5 rounded-lg border p-3.5 text-xs font-semibold transition ${
                  paymentMethod === "CREDIT_CARD"
                    ? "border-primary bg-primary/5 text-foreground"
                    : "border-border bg-surface text-muted"
                }`}
              >
                <CreditCard className="h-4 w-4 text-primary" />
                <span>บัตรเครดิต / เดบิต</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Clean Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-heading text-base font-bold text-foreground">สรุปรายการ</h2>

            <div className="mt-4 space-y-2.5 border-b border-border pb-4 text-xs">
              {cartEntries.map(({ item, quantity }) => (
                <div key={item.id} className="flex justify-between gap-3">
                  <span className="text-foreground">
                    {item.name} <span className="font-mono text-muted">×{quantity}</span>
                  </span>
                  <span className="shrink-0 font-mono font-medium tabular-nums">
                    {formatTHB(item.partPrice * quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between text-muted">
                <span>รวมค่าสินค้า</span>
                <span className="font-mono text-foreground">{formatTHB(partsSubtotal)}</span>
              </div>
              {fulfillmentMode === "INSTALL" ? (
                <div className="flex justify-between text-muted">
                  <span>ค่าแรงติดตั้งประเมิน</span>
                  <span className="font-mono text-foreground">{formatTHB(laborSubtotal)}</span>
                </div>
              ) : (
                <div className="flex justify-between text-muted">
                  <span>ค่าจัดส่งทั่วประเทศ</span>
                  <span className="font-mono text-foreground">{formatTHB(shippingFee)}</span>
                </div>
              )}

              <div className="flex items-baseline justify-between border-t border-border pt-3 text-base font-bold">
                <span>ยอดรวมทั้งหมด</span>
                <span className="font-mono text-foreground">{formatTHB(cartGrandTotal)}</span>
              </div>

              {fulfillmentMode === "INSTALL" && (
                <div className="rounded-lg bg-background p-3 text-xs border border-border">
                  <div className="flex justify-between font-semibold">
                    <span>มัดจำล็อกคิววันนี้</span>
                    <span className="font-mono text-primary">{formatTHB(depositAmount)}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-muted">
                    <span>ชำระส่วนที่เหลือวันรับรถ</span>
                    <span className="font-mono">{formatTHB(remainingBalance)}</span>
                  </div>
                </div>
              )}
            </div>

            {errorMsg && (
              <p className="mt-4 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2.5 text-xs text-primary">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
            >
              {submitting
                ? "กำลังดำเนินการ..."
                : fulfillmentMode === "INSTALL"
                ? `ยืนยันจองคิวติดตั้ง (${formatTHB(depositAmount)})`
                : `ยืนยันสั่งซื้อจัดส่ง (${formatTHB(cartGrandTotal)})`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
