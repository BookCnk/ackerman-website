"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CarFront,
  Heart,
  MessageCircle,
  PackageSearch,
  Search,
  SlidersHorizontal,
  Tag,
  X,
} from "lucide-react";
import { EmptyState } from "@/components/ui/Primitives";
import { useBooking } from "@/components/booking/BookingContext";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  CATALOG_ITEMS,
  CatalogItem,
  VEHICLES,
  formatTHB,
} from "@/lib/mock-erp-data";

type CategoryTab = {
  id: string;
  label: string;
  tier: "PRIMARY" | "SECONDARY";
  matchKeywords: string[];
};

const CATEGORY_TABS: CategoryTab[] = [
  { id: "ALL", label: "ทั้งหมด", tier: "PRIMARY", matchKeywords: [] },
  {
    id: "Shock Absorbers",
    label: "ช่วงล่าง & โช๊คอัพ",
    tier: "PRIMARY",
    matchKeywords: [
      "shock",
      "suspension",
      "coilover",
      "spring",
      "sway",
      "strut",
      "monoball",
      "spacer",
      "ช่วงล่าง",
      "โช๊ค",
      "kw",
      "ohlins",
      "öhlins",
      "bilstein",
      "tein",
      "neotech",
      "profender",
      "eibach",
      "cusco",
      "fall-line",
      "bonoss",
    ],
  },
  {
    id: "Brakes Calipers",
    label: "ระบบเบรก",
    tier: "PRIMARY",
    matchKeywords: [
      "brake",
      "caliper",
      "rotor",
      "pad",
      "เบรก",
      "brembo",
      "ap racing",
      "alcon",
      "endless",
      "mmx",
      "goodridge",
    ],
  },
  {
    id: "Wheels",
    label: "ล้อแม็กฟอร์จ",
    tier: "PRIMARY",
    matchKeywords: [
      "wheel",
      "ล้อ",
      "bbs",
      "rays",
      "enkei",
      "vossen",
      "bc forged",
      "brixton",
      "hre",
      "vorsteiner",
      "forged",
    ],
  },
  {
    id: "Tires",
    label: "ยางสมรรถนะสูง",
    tier: "PRIMARY",
    matchKeywords: ["tire", "ยาง", "michelin", "bridgestone", "pirelli", "yokohama"],
  },
  {
    id: "Exterior",
    label: "ชุดแต่ง Aero & Carbon",
    tier: "SECONDARY",
    matchKeywords: ["exterior", "aero", "adro", "wing", "splitter", "carbon", "eventuri"],
  },
  {
    id: "Exhaust",
    label: "ท่อไอเสีย",
    tier: "SECONDARY",
    matchKeywords: ["exhaust", "ท่อ", "akrapovic", "akrapovič", "eisenmann", "tneer"],
  },
  {
    id: "Performance",
    label: "แรงม้า & ภายใน",
    tier: "SECONDARY",
    matchKeywords: [
      "performance",
      "interior",
      "intake",
      "intercooler",
      "cooling",
      "csf",
      "do88",
      "infinity",
      "recaro",
      "jq werks",
      "acuity",
      "paddle",
      "shifter",
    ],
  },
];

function matchesCategory(item: CatalogItem, catId: string): boolean {
  if (catId === "ALL") return true;
  const tab = CATEGORY_TABS.find((c) => c.id === catId);
  if (!tab) return true;
  const hay = `${item.category} ${item.name} ${item.brand}`.toLowerCase();
  return tab.matchKeywords.some((kw) => hay.includes(kw));
}

function isNonCoreDetailing(item: CatalogItem): boolean {
  const text = `${item.category} ${item.name} ${item.sku}`.toLowerCase();
  return (
    text.includes("ppf") ||
    text.includes("soap") ||
    text.includes("wax") ||
    text.includes("coating")
  );
}

/**
 * Merge live ERP items with curated storefront catalog (deduplicated by SKU/id)
 * so /shop NEVER shrinks when local ERP has fewer rows, while keeping live stock/prices on matches.
 */
function mergeCatalogItems(liveItems: CatalogItem[], curated: CatalogItem[]): CatalogItem[] {
  const map = new Map<string, CatalogItem>();
  for (const c of curated) {
    map.set(c.sku.toLowerCase(), c);
  }
  for (const live of liveItems) {
    const key = live.sku.toLowerCase();
    const existing = map.get(key);
    if (existing) {
      map.set(key, {
        ...existing,
        partPrice: live.partPrice > 0 ? live.partPrice : existing.partPrice,
        stockQty: live.stockQty,
        stockStatus: live.stockStatus,
      });
    } else {
      map.set(key, live);
    }
  }
  return Array.from(map.values());
}

export default function ShopContent() {
  const searchParams = useSearchParams();
  const {
    selectedVehicleId,
    setSelectedVehicleId,
    toggleSavedItem,
    isItemSaved,
  } = useBooking();

  const [catalog, setCatalog] = useState<CatalogItem[]>(CATALOG_ITEMS);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [activeBrand, setActiveBrand] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [stockFilter, setStockFilter] = useState<"ALL" | "IN_STOCK" | "PRE_ORDER">("ALL");
  const [sortBy, setSortBy] = useState<"FEATURED" | "PRICE_ASC" | "PRICE_DESC">("FEATURED");
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Local shop vehicle filter: only pre-apply if ?vehicle= is explicitly in URL
  // so stale localStorage selections never secretly hide the full 55+ product catalog!
  const [shopVehicleFilter, setShopVehicleFilter] = useState<string>("ALL");

  useEffect(() => {
    const urlCat = searchParams.get("category");
    const urlVehicle = searchParams.get("vehicle");
    const urlBrand = searchParams.get("brand");
    const urlQ = searchParams.get("q");

    if (urlCat) {
      const matched = CATEGORY_TABS.find(
        (c) =>
          c.id.toLowerCase() === urlCat.toLowerCase() ||
          c.label.toLowerCase() === urlCat.toLowerCase()
      );
      setActiveCategory(matched ? matched.id : "ALL");
    }
    if (urlVehicle && VEHICLES.some((v) => v.id === urlVehicle)) {
      setShopVehicleFilter(urlVehicle);
      setSelectedVehicleId(urlVehicle);
    } else {
      setShopVehicleFilter("ALL");
    }
    if (urlBrand) {
      setActiveBrand(urlBrand);
    }
    if (urlQ !== null) {
      setSearchQuery(urlQ);
    }
  }, [searchParams, setSelectedVehicleId]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch("/api/v1/inventory/availability?limit=150")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.ok && Array.isArray(data.items) && data.items.length > 0) {
          setCatalog(mergeCatalogItems(data.items, CATALOG_ITEMS));
        } else {
          setCatalog(CATALOG_ITEMS);
        }
      })
      .catch(() => {
        if (active) setCatalog(CATALOG_ITEMS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentVehicle = VEHICLES.find((v) => v.id === shopVehicleFilter);

  const availableBrands = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of catalog) {
      if (isNonCoreDetailing(item)) continue;
      counts.set(item.brand, (counts.get(item.brand) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, [catalog]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = catalog.filter((item) => {
      if (!q && isNonCoreDetailing(item)) return false;
      if (!matchesCategory(item, activeCategory)) return false;
      if (activeBrand !== "ALL" && item.brand.toLowerCase() !== activeBrand.toLowerCase()) {
        return false;
      }
      if (stockFilter !== "ALL" && item.stockStatus !== stockFilter) return false;

      if (shopVehicleFilter !== "ALL") {
        const compat = item.compatibleVehicles || [];
        if (compat.length > 0 && !compat.includes("ALL") && !compat.includes(shopVehicleFilter)) {
          return false;
        }
      }

      if (q) {
        const hay = `${item.name} ${item.brand} ${item.sku} ${item.category} ${item.specs.join(
          " "
        )}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === "PRICE_ASC") return [...list].sort((a, b) => a.partPrice - b.partPrice);
    if (sortBy === "PRICE_DESC") return [...list].sort((a, b) => b.partPrice - a.partPrice);

    return [...list].sort((a, b) => {
      const aCore =
        matchesCategory(a, "Shock Absorbers") ||
        matchesCategory(a, "Brakes Calipers") ||
        matchesCategory(a, "Wheels") ||
        matchesCategory(a, "Tires")
          ? 0
          : 1;
      const bCore =
        matchesCategory(b, "Shock Absorbers") ||
        matchesCategory(b, "Brakes Calipers") ||
        matchesCategory(b, "Wheels") ||
        matchesCategory(b, "Tires")
          ? 0
          : 1;
      return aCore - bCore;
    });
  }, [catalog, activeCategory, activeBrand, stockFilter, shopVehicleFilter, searchQuery, sortBy]);

  const activeFilterCount =
    (stockFilter !== "ALL" ? 1 : 0) +
    (sortBy !== "FEATURED" ? 1 : 0) +
    (activeBrand !== "ALL" ? 1 : 0);

  const resetAllFilters = () => {
    setActiveCategory("ALL");
    setActiveBrand("ALL");
    setSearchQuery("");
    setStockFilter("ALL");
    setSortBy("FEATURED");
    setShopVehicleFilter("ALL");
    setSelectedVehicleId("ALL");
  };

  const handleVehicleChange = (val: string) => {
    setShopVehicleFilter(val);
    setSelectedVehicleId(val);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* LAYER 1: Search + Vehicle Selector + Brand Filter + Filter Button */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาโช๊คอัพ, ล้อแม็ก, เบรก, ยาง, แบรนด์ (เช่น Öhlins, KW, ADRO, NeoTech, BBS)..."
            className="h-11 w-full rounded-lg border border-border bg-surface pr-9 pl-10 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
          {/* Vehicle Selector */}
          <div className="relative sm:w-56">
            <CarFront className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-primary" />
            <select
              aria-label="เลือกรุ่นรถ"
              value={shopVehicleFilter}
              onChange={(e) => handleVehicleChange(e.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-border bg-surface pr-7 pl-9 text-xs font-medium text-foreground focus:border-foreground focus:outline-none"
            >
              <option value="ALL">รถทุกรุ่น ({catalog.length} รายการ)</option>
              {VEHICLES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.make} {v.model} ({v.chassisCode})
                </option>
              ))}
            </select>
          </div>

          {/* Shop by Brand Selector */}
          <div className="relative sm:w-48">
            <Tag className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-primary" />
            <select
              aria-label="เลือกตามแบรนด์"
              value={activeBrand}
              onChange={(e) => setActiveBrand(e.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-border bg-surface pr-7 pl-9 text-xs font-medium text-foreground focus:border-foreground focus:outline-none"
            >
              <option value="ALL">ทุกแบรนด์ ({availableBrands.length})</option>
              {availableBrands.map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} ({b.count})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="col-span-2 inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground transition hover:border-foreground/40 sm:col-span-1"
          >
            <SlidersHorizontal className="h-4 w-4 text-muted" />
            <span>เรียง / กรอง</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* LAYER 2: Clean Category Pills */}
      <div className="mt-4 flex items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORY_TABS.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                  active
                    ? "bg-primary text-white"
                    : cat.tier === "PRIMARY"
                    ? "bg-surface text-foreground hover:bg-surface-elevated"
                    : "border border-border bg-background text-muted hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="hidden shrink-0 font-mono text-xs text-muted sm:block tabular-nums">
          {filteredItems.length} รายการ
        </p>
      </div>

      {/* Active Filter Status Bar */}
      {(currentVehicle || activeBrand !== "ALL" || selectedVehicleId !== "ALL") && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {currentVehicle && (
              <span>
                รุ่นรถ:{" "}
                <strong className="text-foreground">
                  {currentVehicle.make} {currentVehicle.model} ({currentVehicle.chassisCode})
                </strong>
              </span>
            )}
            {activeBrand !== "ALL" && (
              <span>
                แบรนด์: <strong className="text-primary">{activeBrand}</strong>
              </span>
            )}
            {!currentVehicle && selectedVehicleId !== "ALL" && (
              <button
                type="button"
                onClick={() => setShopVehicleFilter(selectedVehicleId)}
                className="text-muted hover:text-foreground"
              >
                กำลังแสดงสินค้าทั้งหมด ({filteredItems.length} รายการ) ·{" "}
                <span className="text-primary underline">กดเพื่อกรองเฉพาะรถที่เลือกไว้</span>
              </button>
            )}
          </div>
          {(currentVehicle || activeBrand !== "ALL") && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="font-semibold text-primary hover:underline"
            >
              แสดงสินค้าทั้งหมด ({catalog.length} รายการ)
            </button>
          )}
        </div>
      )}

      {/* CLEAN 4-INFO PRODUCT GRID */}
      {loading ? (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="h-72 animate-pulse rounded-xl bg-surface" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="mt-12">
          <EmptyState
            icon={PackageSearch}
            title="ไม่พบสินค้าที่ตรงกับเงื่อนไข"
            description="ลองล้างตัวกรองหรือเปลี่ยนคำค้นหา เพื่อดูสินค้าช่วงล่าง ล้อ เบรก และของแต่งทั้งหมด"
            actionLabel="ดูสินค้าทั้งหมด"
            onAction={resetAllFilters}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {filteredItems.map((item) => {
            const saved = isItemSaved(item.id);
            return (
              <article
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:border-foreground/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
                  <Link href={`/shop/${encodeURIComponent(item.id)}`} className="block h-full w-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <span
                    className={`absolute top-2.5 left-2.5 rounded-full bg-background/90 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs ${
                      item.stockStatus === "IN_STOCK" ? "text-success" : "text-warning"
                    }`}
                  >
                    {item.stockStatus === "IN_STOCK" ? "พร้อมส่ง" : "Pre-order"}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleSavedItem(item)}
                    aria-label={saved ? "นำออกจากรายการที่บันทึก" : "บันทึกสินค้า"}
                    className={`absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-background/90 backdrop-blur-xs transition ${
                      saved ? "text-primary" : "text-muted hover:text-foreground"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                  </button>
                </div>

                <Link
                  href={`/shop/${encodeURIComponent(item.id)}`}
                  className="flex flex-1 flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-medium text-muted uppercase">
                        {item.brand}
                      </p>
                      {currentVehicle && (
                        <span className="rounded-sm bg-success/15 px-1.5 py-0.5 text-[10px] font-semibold text-success">
                          ตรงรุ่น
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground transition group-hover:text-primary">
                      {item.name}
                    </h3>
                  </div>

                  <p className="mt-3 font-mono text-base font-bold text-foreground tabular-nums">
                    {formatTHB(item.partPrice)}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      )}

      {/* Scenario E: Helper Strip */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-base font-semibold text-foreground">
            หาสเปกที่ตรงกับรถคุณไม่เจอ หรืออยากให้ช่างช่วยจัดชุดให้?
          </p>
          <p className="mt-0.5 text-xs text-muted">
            ส่งรุ่นรถและงบประมาณทาง LINE ทีมช่าง Ackermann ยินดีเช็ค Fitment ให้ฟรี
          </p>
        </div>
        <a
          href={SITE_CONFIG.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition hover:bg-primary-hover"
        >
          <MessageCircle className="h-4 w-4" />
          <span>ปรึกษาช่างผ่าน LINE</span>
        </a>
      </div>

      {/* Filter & Sort Drawer / Modal */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/65 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setFilterDrawerOpen(false)}
        >
          <div
            className="w-full rounded-t-2xl border border-border bg-surface p-5 shadow-2xl sm:max-w-md sm:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-heading text-base font-semibold text-foreground">
                ตัวกรองและเรียงลำดับ
              </h3>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-elevated text-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">สถานะสินค้า</label>
                <select
                  value={stockFilter}
                  onChange={(e) =>
                    setStockFilter(e.target.value as "ALL" | "IN_STOCK" | "PRE_ORDER")
                  }
                  className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
                >
                  <option value="ALL">ทั้งหมด</option>
                  <option value="IN_STOCK">พร้อมส่ง / พร้อมติดตั้งทันที</option>
                  <option value="PRE_ORDER">สินค้า Pre-order</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">เรียงลำดับ</label>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "FEATURED" | "PRICE_ASC" | "PRICE_DESC")
                  }
                  className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
                >
                  <option value="FEATURED">แนะนำสำหรับคุณ</option>
                  <option value="PRICE_ASC">ราคา: น้อย → มาก</option>
                  <option value="PRICE_DESC">ราคา: มาก → น้อย</option>
                </select>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  resetAllFilters();
                  setFilterDrawerOpen(false);
                }}
                className="h-11 rounded-lg border border-border bg-background text-xs font-medium text-foreground"
              >
                ล้างตัวกรอง
              </button>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="h-11 rounded-lg bg-primary text-xs font-semibold text-white"
              >
                ดู {filteredItems.length} รายการ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
