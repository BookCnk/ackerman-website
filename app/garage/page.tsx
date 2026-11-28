import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import MyGaragePortal from "@/components/garage/MyGaragePortal";

export const metadata: Metadata = {
  title: "My Garage — รถของฉัน ติดตามงานซ่อมสด และประวัติคำสั่งซื้อ — Ackermann Garage",
  description:
    "จัดการรถของคุณ ตรวจสอบสถานะการจองคิวและงานซ่อม 4 ขั้นตอนสดจากระบบ Ackermann ERP ดูประวัติคำสั่งซื้อ สินค้าที่บันทึกไว้ และใบรับประกันดิจิทัล",
};

export default function GaragePage() {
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
              <span className="text-foreground">Garage</span>
            </nav>
            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              My Garage — รถของฉันและติดตามงานซ่อมสด
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              ติดตามสถานะงานซ่อม 4 ขั้นตอนด้วยเลข Booking (ไม่ต้อง Login ก็เช็คได้)
              จัดการรถในโรงรถของคุณ สินค้าที่บันทึกไว้ และประวัติการจองทั้งหมด
            </p>
          </div>
        </section>

        <MyGaragePortal />
      </main>
      <Footer />
    </>
  );
}
