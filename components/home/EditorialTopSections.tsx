"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, CarFront, X } from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";
import { SHOWCASE_BUILDS, VEHICLES } from "@/lib/mock-erp-data";

type JournalArticle = {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  shopHref: string;
  shopLabel: string;
  body: string[];
};

const MARQUE_GROUPS = [
  {
    make: "BMW",
    tagline: "G82 M4 · G80 M3 · G87 M2 · F87 · G20",
    image: "/sites/ind/hero-g87-m2.jpg",
    vehicleId: "bmw-g82-m4",
  },
  {
    make: "Porsche",
    tagline: "992 Carrera / GTS · 718 Cayman · Macan",
    image: "/sites/ind/latest-bbs-g99-m5.jpg",
    vehicleId: "porsche-992-carrera",
  },
  {
    make: "Mercedes-AMG",
    tagline: "W205 C43/C63 · W206 · W463A G63",
    image: "/sites/urban/banner-g-wagon.webp",
    vehicleId: "amg-w205-c43",
  },
  {
    make: "Tesla",
    tagline: "Model 3 Highland · Model Y Performance",
    image: "/images/products/brake-brembo-car.jpg",
    vehicleId: "tesla-model-3",
  },
  {
    make: "Toyota GR",
    tagline: "GR Yaris GXPA16 · GR Supra A90 · GR86",
    image: "/images/products/wheel-enkei-rpf1-car.jpg",
    vehicleId: "toyota-gr-yaris",
  },
  {
    make: "Honda Type R",
    tagline: "Civic Type R FL5 · FK8 Performance",
    image: "/images/products/wheel-rays-te37-car.jpg",
    vehicleId: "honda-civic-fl5",
  },
];

const FEATURED_BRANDS = [
  { name: "ÖHLINS", origin: "SWEDEN", category: "DFV Coilover Systems", query: "Öhlins" },
  { name: "KW SUSPENSION", origin: "GERMANY", category: "V3, Clubsport & DDC", query: "KW" },
  { name: "BILSTEIN", origin: "GERMANY", category: "Monotube B16 Systems", query: "Bilstein" },
  { name: "NEOTECH", origin: "KOREA", category: "Inverted Monotube Coilovers", query: "NeoTech" },
  { name: "BREMBO", origin: "ITALY", category: "GT6 & GT-BM 8-Pot Brakes", query: "Brembo" },
  { name: "AP RACING", origin: "UK", category: "Pro 5000R Radi-CAL", query: "AP Racing" },
  { name: "ALCON / ENDLESS", origin: "UK / JAPAN", category: "Forged Monobloc Brakes", query: "Endless" },
  { name: "MMX CERAMIC", origin: "UK", category: "400mm Carbon Ceramic", query: "MMX" },
  { name: "BBS MOTORSPORT", origin: "GERMANY / JAPAN", category: "FI-R Evo & LM Forged", query: "BBS" },
  { name: "RAYS VOLK RACING", origin: "JAPAN", category: "TE37 Ultra & CE28N-Plus", query: "RAYS" },
  { name: "HRE / BRIXTON FORGED", origin: "USA", category: "Monoblok & Multi-Piece Forged", query: "HRE" },
  { name: "VOSSEN / BC FORGED", origin: "USA / TAIWAN", category: "Custom Forged Concave", query: "Vossen" },
  { name: "ADRO AERO", origin: "USA / KOREA", category: "Prepreg Dry Carbon Kits", query: "ADRO" },
  { name: "AKRAPOVIČ / TNEER", origin: "SLOVENIA / TAIWAN", category: "Titanium Slip-On & Valvetronic", query: "Akrapovič" },
  { name: "RECARO / JQ WERKS", origin: "GERMANY / TAIWAN", category: "Sportster CS & Magnetic Paddles", query: "RECARO" },
  { name: "MICHELIN / BRIDGESTONE", origin: "FRANCE / JAPAN", category: "PS4S, Cup 2 & Potenza RE-71RS", query: "Michelin" },
];

const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "ohlins-vs-kw",
    tag: "SUSPENSION GUIDE",
    readTime: "4 MIN READ",
    title: "Öhlins DFV vs KW Variant 3 — เลือกโช๊คอัพชุดไหนให้เหมาะกับถนนเมืองไทย",
    excerpt:
      "เปรียบเทียบคาแร็กเตอร์วาล์ว Dual Flow Valve กับการแยกปรับ Rebound/Compression อิสระ สำหรับรถยุโรปที่ใช้งานจริงทุกวัน",
    image: "/images/products/susp-coilover-installed.jpg",
    shopHref: "/shop?category=Shock+Absorbers",
    shopLabel: "ดูโช๊คอัพทั้งหมดใน Shop",
    body: [
      "คำถามยอดนิยมที่สุดของเจ้าของ BMW M, Porsche และรถสปอร์ตในเมืองไทยคือ ควรเลือก Öhlins Road & Track (DFV) หรือ KW Variant 3 (V3) ดี — ทั้งคู่เป็นโช๊คอัพเกรดสูงสุด แต่มีบุคลิกการทำงานที่ต่างกันชัดเจน",
      "Öhlins DFV เด่นเรื่องความคมของพวงมาลัยและการซับแรงสะเทือนความเร็วสูง (High-Speed Compression) เมื่อผ่านรอยต่อสะพานหรือหลุมเล็ก ๆ ทำให้รถนิ่งและสื่อสารกับคนขับได้อย่างเป็นธรรมชาติ เหมาะกับคนที่ชอบฟีลลิ่งแน่นคมแบบรถสปอร์ตแท้",
      "KW V3 แยกปรับ Rebound 16 ระดับ และ Low-Speed Compression 12 ระดับอิสระ พร้อมกระบอกสแตนเลส Inox-Line ที่ไม่เป็นสนิม เหมาะมากกับคนที่ต้องการจูนความนุ่มสบายในเมืองแต่ยังคงความหนึบเมื่อขับความเร็วสูงบนทางด่วน",
    ],
  },
  {
    id: "brake-clearance",
    tag: "BRAKE ENGINEERING",
    readTime: "3 MIN READ",
    title: "อัปเกรด Big Brake 380–400mm ต้องเช็คระยะ Clearance ล้ออย่างไรไม่ให้พลาด",
    excerpt:
      "ทำไมล้อขอบ 19 นิ้วเหมือนกันแต่บางลายติดคาลิเปอร์ 6-Pot — สรุปวิธีวัด X-Factor และ Offset ก่อนสั่งซื้อ",
    image: "/images/products/brake-brembo-car.jpg",
    shopHref: "/shop?category=Brakes+Calipers",
    shopLabel: "ดูระบบเบรกใน Shop",
    body: [
      "การอัปเกรดชุดเบรก Brembo GT6 (380mm) หรือจาน Carbon Ceramic 400mm ไม่ได้ดูแค่ขนาดเส้นผ่านศูนย์กลางขอบล้อ (Diameter) เท่านั้น แต่ปัจจัยที่สำคัญที่สุดคือรูปทรงก้านล้อด้านใน (Spoke Clearance / X-Factor)",
      "ที่ Ackermann Garage เราใช้ Template วัดระยะคาลิเปอร์จริงเทียบกับก้านล้อทุกคันก่อนสั่งหรือติดตั้ง เพื่อให้มั่นใจว่าผ่านเบรกได้แบบพอดีโดยไม่ต้องรองสเปเซอร์หนาเกินความจำเป็น",
      "การจับคู่ล้อฟอร์จที่ออกแบบมาเพื่อ Big Brake โดยเฉพาะ เช่น BBS FI-R Evo หรือ RAYS TE37 Ultra ช่วยให้ได้ทั้งระยะ Clearance ที่ปลอดภัยและลดน้ำหนักใต้สปริงไปพร้อมกัน",
    ],
  },
  {
    id: "forged-wheels-unsprung",
    tag: "WHEELS & FITMENT",
    readTime: "3 MIN READ",
    title: "ล้อฟอร์จแท้ลดน้ำหนักใต้สปริง 1 กิโลกรัม ส่งผลต่อการขับขี่มากแค่ไหน",
    excerpt:
      "ทำความเข้าใจ Unsprung Weight และ Rotational Mass ที่ทำให้การออกตัว การเบรก และการเลี้ยวคมขึ้นทันทีหลังเปลี่ยนล้อ",
    image: "/images/products/wheel-bbs-fir.jpg",
    shopHref: "/shop?category=Wheels",
    shopLabel: "ดูล้อแม็กฟอร์จใน Shop",
    body: [
      "น้ำหนักใต้สปริง (Unsprung Weight) คือน้ำหนักที่อยู่ใต้ระบบกันสะเทือน ได้แก่ ล้อ ยาง จานเบรก และคาลิเปอร์ ยิ่งน้ำหนักส่วนนี้น้อยลง โช๊คอัพจะทำงานควบคุมหน้ายางให้แนบพื้นถนนได้เร็วและแม่นยำขึ้นมาก",
      "การเปลี่ยนจากล้อหล่อมาตรฐานมาเป็นล้อฟอร์จอย่าง BBS FI-R Evo (หนักเพียง ~8.2 กก./วง) หรือ RAYS TE37 Ultra สามารถลดน้ำหนักหมุนรวม 4 ล้อลงได้มากกว่า 12–16 กิโลกรัม",
      "ผลลัพธ์ที่สัมผัสได้ทันทีคือ พวงมาลัยเบาและคมขึ้น รถสะเทือนน้อยลงบนผิวถนนขรุขระ และระยะเบรกสั้นลงอย่างชัดเจน",
    ],
  },
  {
    id: "corner-balance-3d",
    tag: "CHASSIS SETUP",
    readTime: "4 MIN READ",
    title: "Corner Balance & ตั้งศูนย์ 3D — ขั้นตอนสุดท้ายที่ทำให้โช๊คแพงทำงานเต็ม 100%",
    excerpt:
      "แม้ติดตั้งโช๊คอัพระดับแสนบาท แต่ถ้าไม่ตั้งพรีโหลดและบาลานซ์น้ำหนัก 4 ล้อ รถอาจดึงซ้าย-ขวาและกินยางไม่เท่ากัน",
    image: "/images/products/susp-kw-v3.png",
    shopHref: "/booking?mode=service",
    shopLabel: "จองคิวตั้งศูนย์ 3D / Corner Balance",
    body: [
      "หลังติดตั้งโช๊คอัพสตรัทปรับเกลียว การวัดความสูงซุ้มล้อ 4 มุมให้เท่ากันด้วยตลับเมตรอย่างเดียวยังไม่เพียงพอ เพราะน้ำหนักเครื่องยนต์ แบตเตอรี่ และตัวผู้ขับทำให้แรงกดที่ล้อแต่ละข้างไม่เท่ากัน",
      "การชั่งน้ำหนัก 4 ล้อ (Corner Weighting / Corner Balance) จะปรับสตรัทละเอียดระดับมิลลิเมตรเพื่อให้ค่าน้ำหนักแนวทแยง (Cross Weight) ใกล้เคียง 50.0% มากที่สุด ช่วยให้อาการเบรกหนักและการเข้าโค้งซ้าย-ขวาสมดุลเท่ากัน",
      "ปิดท้ายด้วยการตั้งศูนย์ 3D ปรับ Camber, Caster และ Toe ตามลักษณะการใช้งานจริงของคุณ (Street / Fast Road / Track Day) เพื่อให้ยางสึกเรียบและยึดเกาะเต็มหน้ายาง",
    ],
  },
];

export default function EditorialTopSections() {
  const router = useRouter();
  const { setSelectedVehicleId } = useBooking();
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const handleSelectChassis = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    router.push(`/shop?vehicle=${encodeURIComponent(vehicleId)}`);
  };

  return (
    <>
      {/* SECTION 2: LATEST WORK (Ferrari Dark Obsidian Editorial) */}
      <section
        id="latest-work"
        className="theme-dark border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
                01 / LATEST WORK
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                ผลงานติดตั้งล่าสุด
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition hover:text-primary"
            >
              <span>ดูผลงานทั้งหมด ({SHOWCASE_BUILDS.length})</span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SHOWCASE_BUILDS.slice(0, 4).map((build, idx) => (
              <Link
                key={build.id}
                href={`/gallery/${encodeURIComponent(build.id)}`}
                className="group block overflow-hidden border border-border bg-surface transition hover:border-foreground/40"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
                  <Image
                    src={build.heroImage}
                    alt={build.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-background/85 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-foreground uppercase backdrop-blur-xs">
                    0{idx + 1} · {build.categoryTag}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                    {build.vehicleLabel} · {build.completedDate}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-medium leading-snug text-foreground transition group-hover:text-primary sm:text-2xl">
                    {build.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                    {build.stanceSpecs.suspension} · {build.stanceSpecs.wheels}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-foreground uppercase">
                      เปิดดู BUILD SHEET & สั่งแต่งตาม
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SELECT YOUR CHASSIS (Ferrari Crisp White Editorial Band) */}
      <section
        id="select-vehicle"
        className="border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
                02 / SELECT YOUR VEHICLE
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                เลือกรถของคุณ
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-muted sm:text-base">
                เลือกยี่ห้อหรือรหัสตัวถังเพื่อเข้าสู่หน้า Shop ที่กรองเฉพาะโช๊คอัพ เบรก และล้อที่ใส่ได้ตรงรุ่น
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition hover:text-primary"
            >
              <span>ดูสินค้าทุกรุ่นใน SHOP</span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </Link>
          </div>

          {/* 6 Marque Visual Cards */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MARQUE_GROUPS.map((group) => (
              <button
                key={group.make}
                type="button"
                onClick={() => handleSelectChassis(group.vehicleId)}
                className="group relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden border border-border bg-surface text-left"
              >
                <Image
                  src={group.image}
                  alt={group.make}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 p-6 text-white">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-white/75 uppercase">
                    {group.tagline}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <h3 className="font-heading text-2xl font-medium tracking-tight">
                      {group.make}
                    </h3>
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-primary text-white transition group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Quick Chassis Code Bar */}
          <div className="mt-8 border-t border-border pt-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
              <CarFront className="h-4 w-4 text-primary" />
              <span>เลือกรหัสตัวถังโดยตรง (DIRECT CHASSIS JUMP)</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {VEHICLES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectChassis(v.id)}
                  className="border border-border bg-surface px-3.5 py-2 font-mono text-xs text-foreground transition hover:border-primary hover:bg-primary hover:text-white"
                >
                  {v.make} {v.chassisCode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PERFORMANCE BRANDS (Ferrari Dark Obsidian Band) */}
      <section
        id="brands"
        className="theme-dark border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
                03 / OFFICIAL & CURATED BRANDS
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                แบรนด์ระดับโลกที่เราคัดสรร
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-muted sm:text-base">
                ทุกแบรนด์ผ่านการคัดเลือกและทดสอบจริงบนถนนเมืองไทย รับประกันสินค้าแท้ 100%
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-4">
            {FEATURED_BRANDS.map((brand) => (
              <Link
                key={brand.name}
                href={`/shop?q=${encodeURIComponent(brand.query)}`}
                className="group flex flex-col justify-between bg-surface p-6 transition hover:bg-surface-elevated"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                    {brand.origin}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-semibold tracking-wide text-foreground transition group-hover:text-primary">
                    {brand.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{brand.category}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-muted uppercase transition group-hover:text-foreground">
                  <span>SHOP BRAND</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ACKERMANN JOURNAL (Ferrari Crisp White Editorial Band) */}
      <section
        id="journal"
        className="border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
              04 / ACKERMANN JOURNAL
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl lg:text-5xl">
              บทความเจาะลึกช่วงล่าง ล้อ และเบรก
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-muted sm:text-base">
              ความรู้เชิงเทคนิคจากประสบการณ์ติดตั้งจริง ช่วยให้คุณตัดสินใจเลือกสเปกได้อย่างมั่นใจ
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group cursor-pointer overflow-hidden border border-border bg-background transition hover:border-foreground"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                    <span>{article.tag}</span>
                    <span className="text-border">·</span>
                    <span className="text-muted">{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-medium leading-snug text-foreground transition group-hover:text-primary">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    <span>อ่านบทความฉบับเต็ม</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="clean-modal-scrollbar max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-border bg-background text-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-surface">
              <Image
                src={activeArticle.image}
                alt={activeArticle.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="ปิดบทความ"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center bg-black/75 text-white transition hover:bg-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                {activeArticle.tag} · {activeArticle.readTime}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-foreground">
                {activeArticle.title}
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-secondary">
                {activeArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                <Link
                  href={activeArticle.shopHref}
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex h-11 items-center gap-2 bg-primary px-6 font-mono text-xs font-bold tracking-[0.12em] text-white uppercase transition hover:bg-primary-hover"
                >
                  <span>{activeArticle.shopLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="text-xs font-medium text-muted hover:text-foreground"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
