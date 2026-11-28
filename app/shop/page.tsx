import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ShopContent from "@/components/shop/ShopContent";

export const metadata: Metadata = {
  title: "Shop — เลือกซื้อช่วงล่าง โช๊คอัพ เบรก ล้อฟอร์จ และยาง — Ackermann Garage",
  description:
    "ค้นหาอะไหล่และของแต่งตรงรุ่น โช๊คอัพ ช่วงล่าง ระบบเบรก ล้อแม็กฟอร์จ และยางสมรรถนะสูง พร้อมเช็คราคาติดตั้งที่อู่หรือสั่งจัดส่งทั่วประเทศ",
};

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-20 pb-20 lg:pt-24">
        <section className="border-b border-border bg-surface py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="breadcrumb" className="font-mono text-xs text-muted">
              <Link href="/" className="transition hover:text-foreground">
                Home
              </Link>
              <span className="mx-2 text-border">/</span>
              <span className="text-foreground">Shop</span>
            </nav>
            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              อะไหล่ช่วงล่าง โช๊คอัพ เบรก ล้อแม็ก และยาง
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              เลือกดูสินค้าทั้งหมดได้ทันที หรือระบุรุ่นรถเพื่อเช็คความเข้ากันได้ (Fitment)
              รองรับทั้งการจองคิวติดตั้งที่อู่และสั่งซื้อจัดส่งทั่วประเทศ
            </p>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center font-mono text-xs text-muted">
              LOADING CATALOG...
            </div>
          }
        >
          <ShopContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
