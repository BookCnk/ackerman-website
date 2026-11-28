"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Music2,
  PackageCheck,
  Phone,
  Play,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const WORKSHOP_STANDARDS = [
  {
    no: "01",
    icon: Wrench,
    title: "ขันน็อตด้วยประแจปอนด์ทุกจุด (Factory Torque Spec)",
    description:
      "น็อตช่วงล่าง โช๊คอัพ และคาลิเปอร์เบรกทุกตัวถูกขันตามค่าแรงบิดมาตรฐานโรงงาน พร้อมมาร์กสีตรวจเช็คซ้ำทุกจุด ไม่มีคาดเดาด้วยมือเปล่า",
  },
  {
    no: "02",
    icon: Compass,
    title: "ตั้งศูนย์ 3D & ชั่งบาลานซ์ 4 ล้อ (Corner Weight)",
    description:
      "ปรับตั้งค่า Camber, Caster, Toe และบาลานซ์น้ำหนักทแยงมุมให้รถตอบสนองนิ่งคมทั้งทางตรงและทางโค้ง พร้อมพิมพ์ใบรายงานค่าศูนย์ให้ลูกค้าเก็บไว้",
  },
  {
    no: "03",
    icon: PackageCheck,
    title: "ห่อหุ้มและส่งคืนอะไหล่เดิมทุกชิ้น (Clean OEM Return)",
    description:
      "อะไหล่เดิมที่ถอดออกจากรถของคุณจะถูกทำความสะอาด ห่อหุ้มกันกระแทก และบรรจุลงกล่องอย่างเรียบร้อยก่อนวางคืนท้ายรถทุกคัน",
  },
  {
    no: "04",
    icon: ShieldCheck,
    title: "ตรวจเช็คระยะหลังติดตั้งฟรี (Post-Install Inspection)",
    description:
      "หลังวิ่งใช้งานครบ 1,000 กม. หรือเมื่อสปริงเซ็ตตัว เชิญนำรถเข้ามาตรวจเช็คแรงบิดน็อตและปรับความสูงซ้ำได้โดยไม่มีค่าใช้จ่ายเพิ่มเติม",
  },
];

const CLIENT_REVIEWS = [
  {
    car: "BMW M3 Competition (G80)",
    setup: "KW V3 + BBS FI-R Evo + 3D Alignment",
    quote:
      "ตอนแรกกังวลว่าเปลี่ยนโช๊คแล้วจะแข็งขับในเมืองไม่ไหว แต่ทีมช่าง Ackermann เซ็ต Rebound กับความสูงให้พอดีมาก ผ่านรอยต่อถนนนุ่มขึ้นกว่ารถเดิมแต่เข้าโค้งมั่นใจขึ้นคนละเรื่อง",
    owner: "คุณภควัต · กรุงเทพฯ",
  },
  {
    car: "Porsche 911 Carrera (992)",
    setup: "Öhlins DFV + Corner Balance",
    quote:
      "ประทับใจความละเอียดครับ ทุกจุดใช้ประแจปอนด์ มีใบรายงานตั้งศูนย์กับค่าน้ำหนัก 4 ล้อชัดเจน และแพ็กโช๊คเดิมคืนใส่กล่องให้อย่างดี สมมาตรฐานศูนย์ยุโรปจริง ๆ",
    owner: "คุณธนกร · สุขุมวิท",
  },
  {
    car: "Honda Civic Type R (FL5)",
    setup: "RAYS TE37 Ultra + Brembo GT6 380mm",
    quote:
      "ปรึกษาเรื่อง Offset ล้อให้ผ่านเบรก 6-Pot แบบไม่ต้องรองสเปเซอร์ ทีมงานคำนวณให้เป๊ะมาก ใส่เสร็จพอดีซุ้มไม่ติดซุ้มเลย จองคิวผ่านเว็บก็สะดวกมากครับ",
    owner: "คุณณัฐพล · นนทบุรี",
  },
];

const FAQ_ITEMS = [
  {
    q: "ถ้ายังไม่แน่ใจว่าอะไหล่ชิ้นไหนใส่รถรุ่นฉันได้ไหม ต้องทำอย่างไร?",
    a: "คุณสามารถเลือกยี่ห้อและรหัสตัวถังจากหน้าแรกหรือหน้า Shop เพื่อให้ระบบกรองสินค้าที่ตรงรุ่น หรือกดทัก LINE Official ส่งรุ่นรถ/ปีรถให้ทีมช่างช่วยเช็คสเปกและระยะ Clearance ให้ฟรีครับ",
  },
  {
    q: "สามารถสั่งซื้ออะไหล่จัดส่งต่างจังหวัดโดยไม่เข้ามาติดตั้งที่อู่ได้ไหม?",
    a: "ได้ครับ ในหน้าสินค้าและตะกร้าสามารถสลับเลือกโหมด 'จัดส่งถึงบ้าน' ได้ทันที โดยระบบจะตัดค่าแรงติดตั้งออกและคำนวณเฉพาะค่าสินค้าพร้อมจัดส่งทั่วประเทศ",
  },
  {
    q: "การจองคิวติดตั้งที่อู่ต้องจ่ายเงินเต็มจำนวนเลยหรือไม่?",
    a: "ไม่ต้องจ่ายเต็มครับ สำหรับสินค้าพร้อมติดตั้งชำระเพียงมัดจำล็อกสต็อกและคิวช่าง (ส่วนที่เหลือชำระวันรับรถ) ส่วนบริการตรวจเช็คช่วงล่าง 24 จุดสามารถจองคิวเข้ามาตรวจเช็คได้ฟรี",
  },
  {
    q: "การติดตั้งโช๊คอัพหรือชุดเบรกใช้เวลาประมาณกี่ชั่วโมง?",
    a: "การติดตั้งโช๊คอัพพร้อมตั้งศูนย์ 3D ใช้เวลาประมาณ 4–5 ชั่วโมง ชุดเบรก Big Brake Kit ประมาณ 3–4 ชั่วโมง และเปลี่ยนล้อ-ยางพร้อมถ่วงล้อประมาณ 1.5–2 ชั่วโมง (แนะนำนัดคิวล่วงหน้าเพื่อจัดช่องซ่อมเฉพาะให้คุณ)",
  },
  {
    q: "มีรับประกันสินค้าและงานติดตั้งนานแค่ไหน?",
    a: "สินค้าทุกชิ้นเป็นของแท้จากผู้ผลิต รับประกันสินค้า 18–36 เดือนตามเงื่อนไขแบรนด์ พร้อมรับประกันงานติดตั้งโดย Ackermann Garage และบริการตรวจเช็คหลังติดตั้งฟรี",
  },
];

export default function EditorialBottomSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* SECTION 6: LONG STORY SHORT — PHILOSOPHY (Ferrari Dark Obsidian Band) */}
      <section
        id="philosophy"
        className="theme-dark border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-surface">
                <Image
                  src="/images/products/brake-brembo-detail.jpg"
                  alt="Ackermann Garage Precision Engineering"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
                05 / LONG STORY SHORT
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium leading-tight tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                ช่วงล่างที่ดีไม่ใช่แค่สวยตอนจอด
                <span className="block text-muted">แต่ต้องมั่นใจทุกความเร็ว</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-secondary sm:text-base">
                Ackermann Garage ก่อตั้งขึ้นจากความหลงใหลในหลักวิศวกรรมเรขาคณิตช่วงล่าง (Ackermann
                Steering Geometry) เราเชื่อว่ารถยุโรปและรถสมรรถนะสูงทุกคันมีบุคลิกเฉพาะตัว
                จึงไม่ควรแต่งแบบสุ่มหรือใส่ตามกระแส — ทุกชุดโช๊คอัพ ล้อฟอร์จ และระบบเบรกที่ออกจากอู่ของเรา
                ถูกคำนวณและปรับจูนให้เหมาะกับถนนเมืองไทยและสไตล์การขับขี่ของคุณโดยเฉพาะ
              </p>

              {/* Ferrari Monumental Number Metrics */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                <div>
                  <p className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl tabular-nums">
                    10<span className="text-primary">+</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    ปีประสบการณ์เฉพาะทาง
                  </p>
                </div>
                <div>
                  <p className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl tabular-nums">
                    1,200<span className="text-primary">+</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    คันที่ผ่านมือทีมช่าง
                  </p>
                </div>
                <div>
                  <p className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl tabular-nums">
                    100<span className="text-primary">%</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    อะไหล่แท้รับประกันศูนย์
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: WORKSHOP STANDARDS & EQUIPMENT (Ferrari Crisp White Editorial Band) */}
      <section
        id="standards"
        className="border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
                06 / WORKSHOP STANDARDS & EQUIPMENT
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl lg:text-5xl">
                มาตรฐานงานติดตั้งและเครื่องมือระดับสากล
              </h2>
            </div>
            <Link
              href="/booking?mode=service"
              className="inline-flex h-11 items-center gap-2 bg-primary px-6 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-primary-hover"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>จองตรวจเช็คช่วงล่างฟรี</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKSHOP_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.no}
                  className="flex flex-col justify-between border border-border bg-surface p-6 transition hover:border-foreground"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-primary" />
                      <span className="font-mono text-xs font-semibold text-muted">
                        {item.no}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-lg font-semibold leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: CLIENT TRUST & REVIEWS (Ferrari Dark Obsidian Band) */}
      <section
        id="trust"
        className="theme-dark border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
              07 / CLIENT TRUST
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl lg:text-5xl">
              เสียงยืนยันจากเจ้าของรถจริง
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CLIENT_REVIEWS.map((rev) => (
              <blockquote
                key={rev.car}
                className="flex flex-col justify-between border border-border bg-surface p-7"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-primary uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{rev.car}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-border pt-4">
                  <p className="text-xs font-semibold text-foreground">{rev.owner}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">{rev.setup}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ ACCORDION (Ferrari Crisp White Editorial Band) */}
      <section
        id="faq"
        className="border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
              08 / FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.015em] sm:text-4xl">
              คำถามที่พบบ่อย
            </h2>
          </div>

          <div className="mt-12 divide-y divide-border border-y border-border">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-heading text-base font-medium text-foreground sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: CONTACT 7-ROW CHANNELS & WIDE 75/25 GOOGLE MAPS */}
      <section
        id="contact-band"
        className="border-t border-border bg-background py-20 text-foreground lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header Matching Reference Structure on Dark Obsidian */}
          <div>
            <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="text-foreground">ช่องทาง</span>
              <span className="text-primary">ติดต่อ</span>
            </h2>
            <div className="mt-3 h-0.5 w-10 bg-primary" />
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              ตัดสินใจไม่ได้ ต้องการข้อมูลเพิ่มเติม หรือเช็คสเปกช่วงล่าง ล้อ และเบรกตรงรุ่น
              สามารถติดต่อเราได้ตามช่องทางเหล่านี้ เรายินดีให้คำแนะนำที่จริงใจ
            </p>
          </div>

          {/* 7 Full-Width Stacked Contact Channel Rows */}
          <div className="mt-8 space-y-2.5">
            {[
              {
                label: "โทรศัพท์",
                value: SITE_CONFIG.phoneDisplay,
                href: SITE_CONFIG.phoneHref,
                icon: Phone,
                badgeClass: "bg-primary text-white",
                external: false,
              },
              {
                label: "EMAIL",
                value: SITE_CONFIG.email,
                href: SITE_CONFIG.emailHref,
                icon: Mail,
                badgeClass: "bg-surface-elevated text-foreground border border-border",
                external: false,
              },
              {
                label: "LINE",
                value: SITE_CONFIG.lineId,
                href: SITE_CONFIG.lineUrl,
                icon: MessageCircle,
                badgeClass: "badge-line",
                external: true,
              },
              {
                label: "FACEBOOK",
                value: SITE_CONFIG.facebookLabel,
                href: SITE_CONFIG.facebookUrl,
                icon: Globe,
                badgeClass: "badge-facebook",
                external: true,
              },
              {
                label: "INSTAGRAM",
                value: SITE_CONFIG.instagramLabel,
                href: SITE_CONFIG.instagramUrl,
                icon: Camera,
                badgeClass: "badge-instagram",
                external: true,
              },
              {
                label: "YOUTUBE",
                value: SITE_CONFIG.youtubeLabel,
                href: SITE_CONFIG.youtubeUrl,
                icon: Play,
                badgeClass: "badge-youtube",
                external: true,
              },
              {
                label: "TIKTOK",
                value: SITE_CONFIG.tiktokLabel,
                href: SITE_CONFIG.tiktokUrl,
                icon: Music2,
                badgeClass: "badge-tiktok border border-border",
                external: true,
              },
            ].map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.external ? "_blank" : undefined}
                  rel={ch.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 border border-border bg-surface px-4 py-3.5 transition hover:border-foreground/40 hover:bg-surface-elevated sm:px-5"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${ch.badgeClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-muted uppercase">
                        {ch.label}
                      </p>
                      <p className="mt-0.5 font-heading text-base font-bold tracking-wide text-foreground transition group-hover:text-primary sm:text-lg tabular-nums">
                        {ch.value}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              );
            })}
          </div>

          {/* Wide 75% Google Map + 25% Address Panel */}
          <div className="mt-10 grid overflow-hidden border border-border bg-surface lg:grid-cols-12">
            {/* Left 75%: Grayscale Editorial Google Map with Floating Open in Maps Button */}
            <div className="relative min-h-[300px] bg-surface-elevated lg:col-span-9 lg:min-h-[320px]">
              <iframe
                title="Ackermann Garage Location on Google Maps"
                src={SITE_CONFIG.googleMapsEmbedUrl}
                className="h-full w-full min-h-[300px] border-0 grayscale-[85%] contrast-[1.08] lg:min-h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={SITE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 bg-white px-3.5 py-2 text-xs font-semibold text-black shadow-md transition hover:bg-primary hover:text-white"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Right 25%: Clean Address & Hours Box */}
            <div className="flex flex-col justify-between border-t border-border bg-surface p-6 lg:col-span-3 lg:border-t-0 lg:border-l">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                  ที่อยู่
                </p>
                <h3 className="mt-2 font-heading text-base font-bold tracking-wide text-foreground uppercase">
                  {SITE_CONFIG.branchName}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {SITE_CONFIG.addressLine1}
                  <br />
                  {SITE_CONFIG.addressLine2}
                </p>
                <div className="mt-4 space-y-1 border-t border-border pt-3 text-xs text-muted">
                  <p className="text-foreground">{SITE_CONFIG.openingHours}</p>
                  <p>{SITE_CONFIG.closedDay}</p>
                </div>
              </div>

              <Link
                href="/booking?mode=service"
                className="mt-6 inline-flex h-10 w-full items-center justify-center gap-2 bg-primary px-4 font-mono text-[11px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-primary-hover"
              >
                <span>นัดหมายเข้ารับบริการ</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
