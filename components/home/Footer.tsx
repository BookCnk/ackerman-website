import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/", label: "หน้าแรก (Home)" },
  { href: "/shop", label: "ร้านค้าอะไหล่ (Shop)" },
  { href: "/gallery", label: "ผลงานแต่งรถ (Gallery)" },
  { href: "/booking", label: "จองคิว & สั่งซื้อ (Booking)" },
  { href: "/garage", label: "รถของฉัน (Garage)" },
];

const CORE_SPECIALTIES = [
  { href: "/shop?category=Shock+Absorbers", label: "ช่วงล่างและโช๊คอัพ" },
  { href: "/shop?category=Brakes+Calipers", label: "ระบบเบรกสมรรถนะสูง" },
  { href: "/shop?category=Wheels", label: "ล้อแม็กฟอร์จ & Flow-Formed" },
  { href: "/shop?category=Tires", label: "ยางสมรรถนะสูง" },
  { href: "/booking?mode=service", label: "ตั้งศูนย์ 3D & ตรวจเช็คช่วงล่าง" },
];

const SOCIALS = [
  { href: SITE_CONFIG.facebookUrl, label: "Facebook" },
  { href: SITE_CONFIG.instagramUrl, label: "Instagram" },
  { href: SITE_CONFIG.lineUrl, label: `LINE ${SITE_CONFIG.lineId}` },
  { href: SITE_CONFIG.youtubeUrl, label: "YouTube" },
  { href: SITE_CONFIG.tiktokUrl, label: "TikTok" },
  { href: SITE_CONFIG.googleMapsDirectionsUrl, label: "Google Maps" },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-flex rounded-sm bg-white px-3.5 py-2">
            <Image
              src="/logo.png"
              alt="Ackermann Garage"
              width={1774}
              height={887}
              className="h-8 w-auto brightness-0"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            ศูนย์วิศวกรรมช่วงล่าง โช๊คอัพ ระบบเบรก ล้อแม็กฟอร์จ และยางสมรรถนะสูง
            สำหรับรถยุโรป รถสปอร์ต และ Performance Car
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5 text-xs">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-border bg-surface px-3 py-1 text-muted transition hover:border-primary/50 hover:text-foreground"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
            เมนูหลัก
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted transition hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
            ความเชี่ยวชาญของเรา
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {CORE_SPECIALTIES.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-muted transition hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
            ติดต่อศูนย์บริการ
          </h3>
          <address className="mt-4 flex flex-col gap-3 text-sm not-italic text-muted">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{SITE_CONFIG.fullAddress}</span>
            </p>
            <p className="flex items-center gap-2.5 font-mono tabular-nums">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <a href={SITE_CONFIG.phoneHref} className="transition hover:text-foreground">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a href={SITE_CONFIG.emailHref} className="transition hover:text-foreground">
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-xs">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              <span>{SITE_CONFIG.openingHours}</span>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Ackermann Garage. สงวนลิขสิทธิ์</p>
          <p className="flex items-center gap-3">
            <Link href="/garage" className="transition hover:text-foreground">
              ตรวจสอบสถานะคิว
            </Link>
            <span className="text-border">·</span>
            <Link href="/booking" className="transition hover:text-foreground">
              จองบริการอู่
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
