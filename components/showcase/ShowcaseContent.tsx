"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Layers, Wrench } from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";
import {
  CATALOG_ITEMS,
  SHOWCASE_BUILDS,
  calculateDeposit,
  formatTHB,
} from "@/lib/mock-erp-data";

export default function ShowcaseContent() {
  const router = useRouter();
  const { loadBuildPreset } = useBooking();
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  const brandFilters = useMemo(() => {
    const brands = Array.from(
      new Set(
        SHOWCASE_BUILDS.map((b) => {
          const words = b.vehicleLabel.split(" ");
          return words[1] || words[0];
        })
      )
    );
    return ["ALL", ...brands];
  }, []);

  const filteredBuilds = useMemo(() => {
    if (activeFilter === "ALL") return SHOWCASE_BUILDS;
    return SHOWCASE_BUILDS.filter((b) =>
      b.vehicleLabel.toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [activeFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Brand Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {brandFilters.map((brand) => {
          const active = activeFilter === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => setActiveFilter(brand)}
              className={`rounded-md border px-3.5 py-2 font-mono text-xs font-medium uppercase transition ${
                active
                  ? "border-primary bg-primary text-foreground"
                  : "border-border bg-surface text-muted hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {brand === "ALL" ? `ทั้งหมด (${SHOWCASE_BUILDS.length})` : brand}
            </button>
          );
        })}
      </div>

      {/* Build Cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredBuilds.map((build) => {
          const parts = build.partIds
            .map((id) => CATALOG_ITEMS.find((i) => i.id === id))
            .filter((i): i is NonNullable<typeof i> => Boolean(i));
          const calc = calculateDeposit(parts);

          return (
            <article
              key={build.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition hover:border-primary/50"
            >
              <Link
                href={`/gallery/${encodeURIComponent(build.id)}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated"
              >
                <Image
                  src={build.heroImage}
                  alt={build.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-sm border border-primary/40 bg-background/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary backdrop-blur">
                  {build.categoryTag}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[11px] text-muted tabular-nums">
                    ส่งมอบ {build.completedDate} · {build.vehicleLabel}
                  </p>
                  <Link href={`/gallery/${encodeURIComponent(build.id)}`}>
                    <h2 className="mt-1.5 font-heading text-lg font-semibold text-foreground transition group-hover:text-primary">
                      {build.title}
                    </h2>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                    {build.summary}
                  </p>

                  <div className="mt-4 space-y-1.5 rounded-md border border-border bg-background p-3 text-xs">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground">
                      <Layers className="h-3.5 w-3.5 text-primary" />
                      <span>BUILD SHEET ({parts.length} รายการ)</span>
                    </p>
                    <p className="line-clamp-1 text-muted">
                      <span className="text-foreground">ช่วงล่าง:</span>{" "}
                      {build.stanceSpecs.suspension}
                    </p>
                    <p className="line-clamp-1 text-muted">
                      <span className="text-foreground">ล้อ/ยาง:</span>{" "}
                      {build.stanceSpecs.wheels}
                    </p>
                    <p className="line-clamp-1 text-muted">
                      <span className="text-foreground">เบรก:</span>{" "}
                      {build.stanceSpecs.brakes}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <div className="flex items-baseline justify-between font-mono tabular-nums">
                    <span className="text-xs text-muted">งบประเมินทั้งเซ็ต</span>
                    <span className="text-lg font-bold text-foreground">
                      {formatTHB(calc.grandTotal)}
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/gallery/${encodeURIComponent(build.id)}`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-border bg-surface-elevated text-xs font-medium text-foreground transition hover:border-foreground/40"
                    >
                      <span>ดู Build Sheet</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        loadBuildPreset(build.vehicleId, build.partIds, parts);
                        router.push("/booking");
                      }}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-primary text-xs font-semibold text-foreground transition hover:bg-primary-hover"
                    >
                      <Wrench className="h-3.5 w-3.5" />
                      <span>แต่งตามคันนี้</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
