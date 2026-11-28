import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ShowcaseContent from "@/components/showcase/ShowcaseContent";

export const metadata: Metadata = {
  title: "Gallery — ผลงานแต่งรถและ Build Sheet — Ackermann Garage",
  description:
    "ชมผลงานการเซ็ตอัพช่วงล่าง โช๊คอัพ เบรก และล้อฟอร์จจากรถลูกค้าจริง พร้อม Build Sheet แยกรายการและเลือกแต่งตามได้ทันที",
};

export default function GalleryPage() {
  return (
    <div className="theme-dark min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-20 lg:pt-24">
        <section className="border-b border-border bg-surface py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="breadcrumb" className="text-xs text-muted">
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">Gallery</span>
            </nav>
            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              ผลงานจริงจากรถลูกค้า
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              เลือกดูผลงานตามรุ่นรถ กดเข้าไปดู Build Sheet อะไหล่ทั้งหมดในแต่ละคันเพื่อเลือกซื้อหรือจองติดตั้งได้ทันที
            </p>
          </div>
        </section>

        <ShowcaseContent />
      </main>
      <Footer />
    </div>
  );
}
