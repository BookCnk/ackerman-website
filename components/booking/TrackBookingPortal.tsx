"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Phone, QrCode } from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";
import { ErpBookingRecord, INITIAL_ERP_BOOKINGS, formatTHB } from "@/lib/mock-erp-data";
import { formatDateTH } from "@/lib/format";

const REPAIR_STAGES = [
  {
    step: 1,
    th: "รับรถเข้าอู่",
    desc: "ตรวจรับรถและตรวจสอบรายการอะไหล่ให้ครบถ้วน",
  },
  {
    step: 2,
    th: "กำลังติดตั้งและเซ็ตอัพ",
    desc: "ทีมช่างดำเนินการติดตั้งช่วงล่าง เบรก หรือล้อตามสเปก",
  },
  {
    step: 3,
    th: "ตั้งศูนย์ 3D & ตรวจเช็คคุณภาพ",
    desc: "ตั้งศูนย์ความละเอียดสูงและทดสอบความปลอดภัยก่อนส่งมอบ",
  },
  {
    step: 4,
    th: "รถพร้อมส่งมอบ",
    desc: "เสร็จสมบูรณ์ พร้อมรับรถและชำระยอดคงเหลือที่ศูนย์บริการ",
  },
] as const;

export default function TrackBookingPortal({ bookingNo }: { bookingNo: string }) {
  const { bookings } = useBooking();

  const fallbackRecord =
    bookings.find((b) => b.bookingNo.toLowerCase() === bookingNo.toLowerCase()) ??
    INITIAL_ERP_BOOKINGS[0];

  const [liveRecord, setLiveRecord] = useState<ErpBookingRecord>(fallbackRecord);

  useEffect(() => {
    fetch(`/api/bookings/${encodeURIComponent(bookingNo)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.ok && data.booking) {
          setLiveRecord(data.booking as ErpBookingRecord);
        }
      })
      .catch(() => {});
  }, [bookingNo]);

  const record = liveRecord;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-background p-6 shadow-xs sm:p-8">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary px-3 py-1 font-mono text-xs font-semibold text-white tabular-nums">
                #{record.bookingNo}
              </span>
              <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                {record.partsReadiness}
              </span>
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              {record.vehicleLabel}
            </h2>
            <p className="mt-1 text-sm text-muted">
              ทะเบียน {record.licensePlate} · นัดวันที่ {formatDateTH(record.appointmentDate)}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-background text-primary border border-border">
              <QrCode className="h-6 w-6" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-foreground">ยื่นที่หน้าศูนย์บริการ</p>
              <p className="text-muted">แจ้งเลข #{record.bookingNo}</p>
            </div>
          </div>
        </div>

        {/* 4-Step Progress */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {REPAIR_STAGES.map((st) => {
            const completed = record.repairStage >= st.step;
            const current = record.repairStage === st.step;
            return (
              <div
                key={st.step}
                className={`rounded-xl border p-4 ${
                  current
                    ? "border-primary bg-primary/5"
                    : completed
                    ? "border-success/30 bg-success/5"
                    : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-muted">0{st.step}</span>
                  {completed && <CheckCircle2 className="h-4 w-4 text-success" />}
                </div>
                <p className="mt-2 font-heading text-sm font-bold text-foreground">{st.th}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{st.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Summary & Contact */}
        <div className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
          <div className="rounded-xl bg-surface p-4 text-xs space-y-2">
            <p className="font-semibold text-foreground">รายการบริการ / อะไหล่</p>
            {record.items.map((item, idx) => (
              <div key={idx} className="flex justify-between gap-2 text-muted">
                <span>{item.name}</span>
                <span className="shrink-0 font-mono text-foreground">
                  {formatTHB(item.partPrice + item.laborPrice)}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-surface p-4 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-muted">ยอดรวมทั้งหมด</span>
              <span className="font-mono font-bold text-foreground">
                {formatTHB(record.grandTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">มัดจำแล้ว</span>
              <span className="font-mono font-semibold text-success">
                {formatTHB(record.depositPaid)}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="font-semibold text-foreground">คงเหลือวันรับรถ</span>
              <span className="font-mono font-bold text-primary">
                {formatTHB(record.remainingBalance)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/garage"
            className="text-xs font-semibold text-muted hover:text-foreground"
          >
            ← กลับหน้า My Garage
          </Link>
          <a
            href="tel:021234567"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>ติดต่อศูนย์บริการ (02-123-4567)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
