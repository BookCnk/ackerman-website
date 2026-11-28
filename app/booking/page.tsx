import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import BookingCheckout from "@/components/booking/BookingCheckout";

export const metadata: Metadata = {
  title: "Booking & Checkout — จองคิวติดตั้ง สั่งซื้อจัดส่ง และจองเช็คช่วงล่าง — Ackermann Garage",
  description:
    "เลือกจองคิวติดตั้งอะไหล่ที่อู่ Ackermann Garage สั่งซื้ออะไหล่จัดส่งทั่วประเทศ หรือจองคิวตรวจเช็คช่วงล่างและตั้งศูนย์ 3D ออนไลน์",
};

export default function BookingPage() {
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
              <span className="text-foreground">Booking</span>
            </nav>
            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              จองคิวติดตั้ง สั่งซื้อจัดส่ง และบริการช่วงล่าง
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              รองรับทั้ง 3 รูปแบบ: ติดตั้งอะไหล่ที่อู่พร้อมล็อกคิวช่าง, สั่งซื้ออะไหล่จัดส่งทั่วประเทศ
              และจองคิวตรวจเช็คช่วงล่าง/ตั้งศูนย์ 3D ล้วน
            </p>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center font-mono text-xs text-muted">
              LOADING CHECKOUT...
            </div>
          }
        >
          <BookingCheckout />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
