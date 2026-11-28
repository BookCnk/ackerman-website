import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarCheck } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-black text-white"
    >
      {/* Crystal-Clear Full-Bleed Video Backdrop (Zero white fog/haze) */}
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          src="/hero.mp4"
          poster="/sites/ind/hero-g87-m2.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Ultra-light left readability scrim only — leaves 90%+ of the video completely clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-20" />

      {/* Center-Left Ferrari Editorial Statement */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.26em] text-primary uppercase drop-shadow-sm">
            ACKERMANN GARAGE · CHASSIS & SUSPENSION ATELIER
          </p>

          <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-white uppercase drop-shadow-md sm:text-6xl lg:text-[72px]">
            PRECISION IN
            <span className="block">EVERY CORNER.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 drop-shadow-sm sm:text-lg">
            แม่นยำทุกโค้ง ตั้งแต่โช๊คอัพถึงหน้ายาง — ศูนย์วิศวกรรมช่วงล่าง ระบบเบรก
            และล้อฟอร์จสำหรับรถยุโรป รถสปอร์ต และ Performance Car ในกรุงเทพฯ
          </p>

          {/* Primary & Outline CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center gap-2.5 bg-primary px-8 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase shadow-md transition hover:bg-primary-hover"
            >
              <span>เข้าสู่หน้า SHOP</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/booking?mode=service"
              className="inline-flex h-12 items-center justify-center gap-2.5 border border-white/60 bg-black/25 px-8 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase backdrop-blur-xs transition hover:border-white hover:bg-white hover:text-black"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>นัดหมายติดตั้ง / ตั้งศูนย์</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Slim Translucent Bottom Rail (No heavy white bar) */}
      <div className="relative z-10 border-t border-white/15 bg-black/35 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-white/85 uppercase">
            <span>ÖHLINS · KW · BILSTEIN</span>
            <span className="hidden text-white/30 sm:inline">/</span>
            <span>BREMBO · MMX CERAMIC</span>
            <span className="hidden text-white/30 sm:inline">/</span>
            <span>BBS · RAYS · MICHELIN</span>
          </div>

          <a
            href="#latest-work"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-white uppercase transition hover:text-primary"
          >
            <span>EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5 text-primary" />
          </a>
        </div>
      </div>
    </section>
  );
}
