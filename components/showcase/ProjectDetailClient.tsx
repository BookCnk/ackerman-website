"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/Primitives";
import { useBooking } from "@/components/booking/BookingContext";
import {
  CatalogItem,
  ShowcaseBuild,
  formatTHB,
} from "@/lib/mock-erp-data";

export default function ProjectDetailClient({
  build,
  parts,
}: {
  build: ShowcaseBuild;
  parts: CatalogItem[];
}) {
  const router = useRouter();
  const { loadBuildPreset, addItem } = useBooking();
  const [activeImage, setActiveImage] = useState(build.heroImage);
  const [checkedIds, setCheckedIds] = useState<string[]>(parts.map((p) => p.id));

  const togglePart = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedParts = parts.filter((p) => checkedIds.includes(p.id));
  const selectedPartsTotal = selectedParts.reduce((s, p) => s + p.partPrice, 0);
  const selectedLaborTotal = selectedParts.reduce((s, p) => s + p.laborPrice, 0);
  const selectedGrandTotal = selectedPartsTotal + selectedLaborTotal;

  const handleCloneFullBuild = () => {
    loadBuildPreset(build.vehicleId, build.partIds, parts);
    router.push("/booking");
  };

  const handleAddSelectedParts = () => {
    if (selectedParts.length === 0) return;
    selectedParts.forEach((p, idx) => {
      addItem(p, idx === selectedParts.length - 1);
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb & Back */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <nav aria-label="breadcrumb" className="font-mono text-xs text-muted">
          <Link href="/" className="transition hover:text-foreground">
            Home
          </Link>
          <span className="mx-2 text-border">/</span>
          <Link href="/gallery" className="transition hover:text-foreground">
            Gallery
          </Link>
          <span className="mx-2 text-border">/</span>
          <span className="text-foreground">{build.vehicleLabel}</span>
        </nav>

        <Link
          href="/gallery"
          className="inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>กลับหน้า Gallery</span>
        </Link>
      </div>

      {/* Top Layout: Gallery Photos + Build Spec Overview */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface">
            <Image
              src={activeImage}
              alt={build.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {build.galleryImages.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {build.galleryImages.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative aspect-[16/10] overflow-hidden rounded-md border bg-surface transition ${
                    activeImage === img
                      ? "border-primary"
                      : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`${build.title} ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <StatusBadge tone="primary">{build.categoryTag}</StatusBadge>
          <h1 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {build.title}
          </h1>
          <p className="mt-1.5 font-mono text-xs text-muted tabular-nums">
            {build.vehicleLabel} · ส่งมอบเมื่อ {build.completedDate}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-secondary">{build.summary}</p>

          {/* 4-Pillar Stance Specs */}
          <div className="mt-6 space-y-2.5 rounded-lg border border-border bg-surface p-4 text-xs">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
              SETUP OVERVIEW
            </p>
            <div className="grid gap-2 pt-1">
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2">
                <span className="text-muted">ช่วงล่าง (Suspension)</span>
                <span className="text-right font-medium text-foreground">
                  {build.stanceSpecs.suspension}
                </span>
              </div>
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2">
                <span className="text-muted">ล้อและยาง (Wheels & Tires)</span>
                <span className="text-right font-medium text-foreground">
                  {build.stanceSpecs.wheels}
                </span>
              </div>
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2">
                <span className="text-muted">ระบบเบรก (Brakes)</span>
                <span className="text-right font-medium text-foreground">
                  {build.stanceSpecs.brakes}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">ชุดแต่ง / ท่อ</span>
                <span className="text-right font-medium text-foreground">
                  {build.stanceSpecs.exhaustOrAero}
                </span>
              </div>
            </div>
          </div>

          {/* Direct Full Clone CTA + LINE Consult */}
          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleCloneFullBuild}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              <Wrench className="h-4 w-4" />
              <span>เลือกแต่งตามคันนี้ทั้งชุด ({parts.length} รายการ)</span>
            </button>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-surface text-xs font-semibold text-foreground transition hover:border-foreground/40"
            >
              ปรึกษาชุดแต่งนี้กับช่างผ่าน LINE
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Build Sheet (Select Individual Parts) */}
      <section className="mt-12 rounded-lg border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              <Layers className="h-4 w-4" />
              <span>INTERACTIVE BUILD SHEET</span>
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-foreground">
              รายการอะไหล่ที่ใช้ในคันนี้ — ติ๊กเลือกเฉพาะชิ้นที่ต้องการได้
            </h2>
          </div>

          <div className="text-left font-mono sm:text-right tabular-nums">
            <p className="text-xs text-muted">
              เลือกแล้ว {selectedParts.length} / {parts.length} รายการ (รวมค่าแรงติดตั้ง)
            </p>
            <p className="text-xl font-bold text-primary">
              {formatTHB(selectedGrandTotal)}
            </p>
          </div>
        </div>

        <div className="mt-5 divide-y divide-border">
          {parts.map((part) => {
            const checked = checkedIds.includes(part.id);
            return (
              <div
                key={part.id}
                className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => togglePart(part.id)}
                    aria-label={`เลือก ${part.name}`}
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition ${
                      checked
                        ? "border-primary bg-primary text-foreground"
                        : "border-border bg-background text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>

                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border border-border bg-surface-elevated">
                    <Image src={part.image} alt={part.name} fill className="object-cover" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-muted uppercase">
                        {part.brand} · {part.sku}
                      </span>
                      {part.stockStatus === "IN_STOCK" ? (
                        <StatusBadge tone="success" icon={CheckCircle2}>
                          พร้อมติดตั้ง
                        </StatusBadge>
                      ) : (
                        <StatusBadge tone="warning" icon={Clock}>
                          Pre-order {part.leadTimeDays || 14} วัน
                        </StatusBadge>
                      )}
                    </div>
                    <Link
                      href={`/shop/${encodeURIComponent(part.id)}`}
                      className="mt-1 block font-heading text-sm font-semibold text-foreground hover:text-primary"
                    >
                      {part.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      ค่าแรงติดตั้งประเมิน {formatTHB(part.laborPrice)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pl-8 sm:pl-0">
                  <div className="font-mono text-right tabular-nums">
                    <p className="text-sm font-bold text-foreground">
                      {formatTHB(part.partPrice)}
                    </p>
                    <p className="text-[11px] text-muted">
                      รวมติดตั้ง {formatTHB(part.partPrice + part.laborPrice)}
                    </p>
                  </div>
                  <Link
                    href={`/shop/${encodeURIComponent(part.id)}`}
                    className="rounded-md border border-border bg-surface-elevated px-3 py-1.5 text-xs text-muted transition hover:text-foreground"
                  >
                    ดูสเปก
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            disabled={selectedParts.length === 0}
            onClick={handleAddSelectedParts}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface-elevated px-5 text-sm font-medium text-foreground transition hover:border-foreground/40 disabled:opacity-50"
          >
            <ShoppingBag className="h-4 w-4 text-primary" />
            <span>เพิ่มเฉพาะรายการที่ติ๊ก ({selectedParts.length} ชิ้น) ลงตะกร้า</span>
          </button>
          <button
            type="button"
            onClick={handleCloneFullBuild}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-foreground transition hover:bg-primary-hover"
          >
            <Wrench className="h-4 w-4" />
            <span>จองคิวแต่งตามคันนี้ทั้งชุด</span>
          </button>
        </div>
      </section>
    </div>
  );
}
