import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOG_ITEMS, formatTHB } from "@/lib/mock-erp-data";

const CORE_CATEGORIES = [
  {
    key: "Shock Absorbers",
    title: "ช่วงล่าง & โช๊คอัพ",
    subtitle: "Öhlins · KW · Bilstein",
    image: "/images/products/susp-kw-v3.png",
    href: "/shop?category=Shock+Absorbers",
  },
  {
    key: "Brakes Calipers",
    title: "ระบบเบรก",
    subtitle: "Brembo · AP Racing · Endless",
    image: "/images/products/brake-brembo-gt6.jpg",
    href: "/shop?category=Brakes+Calipers",
  },
  {
    key: "Wheels",
    title: "ล้อแม็กฟอร์จ",
    subtitle: "BBS · RAYS · Enkei",
    image: "/images/products/wheel-bbs-fir.jpg",
    href: "/shop?category=Wheels",
  },
  {
    key: "Tires",
    title: "ยางสมรรถนะสูง",
    subtitle: "Michelin · Bridgestone",
    image: "/images/products/tire-michelin-ps5.webp",
    href: "/shop?category=Tires",
  },
];

const SECONDARY_LINKS = [
  { label: "ท่อไอเสีย", href: "/shop?category=Exhaust" },
  { label: "ชุดแต่ง Aero & Carbon", href: "/shop?category=Exterior" },
  { label: "ดูสินค้าทั้งหมด", href: "/shop" },
];

export default function CoreSpecialtiesSection() {
  const featuredParts = CATALOG_ITEMS.filter((item) => {
    const cat = `${item.category} ${item.name}`.toLowerCase();
    return (
      !cat.includes("ppf") &&
      (cat.includes("coilover") ||
        cat.includes("shock") ||
        cat.includes("brake") ||
        cat.includes("bbs") ||
        cat.includes("kw") ||
        cat.includes("ohlins") ||
        cat.includes("öhlins") ||
        cat.includes("brembo") ||
        cat.includes("michelin"))
    );
  }).slice(0, 4);

  return (
    <section className="bg-background py-16 text-foreground lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Core 4 Categories */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              เลือกชมตามหมวดหมู่หลัก
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              อะไหล่แท้คัดสรรเฉพาะสำหรับงานช่วงล่าง เบรก ล้อ และยาง
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {SECONDARY_LINKS.map((sec) => (
              <Link
                key={sec.label}
                href={sec.href}
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-medium text-muted transition hover:border-foreground/30 hover:text-foreground"
              >
                {sec.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {CORE_CATEGORIES.map((cat) => (
            <Link
              key={cat.key}
              href={cat.href}
              className="group overflow-hidden rounded-xl border border-border bg-surface transition hover:border-foreground/30 hover:shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-heading text-base font-semibold text-foreground transition group-hover:text-primary sm:text-lg">
                  {cat.title}
                </h3>
                <p className="mt-0.5 text-xs text-muted">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Clean 4-Card Popular Parts */}
        <div className="mt-16 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              สินค้าแนะนำยอดนิยม
            </h2>
            <p className="mt-1 text-sm text-muted">
              เลือกดูรายละเอียดและเช็คความเข้ากันได้กับรถของคุณ
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>ดูทั้งหมด</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {featuredParts.map((item) => (
            <Link
              key={item.id}
              href={`/shop/${encodeURIComponent(item.id)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background transition hover:border-foreground/30 hover:shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    item.stockStatus === "IN_STOCK"
                      ? "bg-background/90 text-success"
                      : "bg-background/90 text-warning"
                  }`}
                >
                  {item.stockStatus === "IN_STOCK" ? "พร้อมส่ง" : "Pre-order"}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[11px] font-medium text-muted uppercase">{item.brand}</p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground transition group-hover:text-primary">
                    {item.name}
                  </h3>
                </div>
                <p className="mt-3 font-mono text-base font-bold text-foreground tabular-nums">
                  {formatTHB(item.partPrice)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
