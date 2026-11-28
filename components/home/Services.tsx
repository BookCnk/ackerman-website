import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  Gauge,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";

const WORKSHOP_SERVICES = [
  {
    icon: Gauge,
    title: "ตรวจเช็คช่วงล่าง 24 จุด",
    price: "ฟรี",
    description: "ตรวจเช็คลูกหมาก บูช โช๊คอัพ และระบบเบรกอย่างละเอียดพร้อมคำแนะนำก่อนตัดสินใจ",
  },
  {
    icon: Compass,
    title: "ตั้งศูนย์ 3D ความละเอียดสูง",
    price: "เริ่มต้น ฿2,500",
    description: "ตั้งค่า Camber, Caster, Toe แม่นยำสำหรับรถยุโรปและรถสปอร์ต",
  },
  {
    icon: SlidersHorizontal,
    title: "ติดตั้งโช๊คอัพ & Corner Balance",
    price: "เริ่มต้น ฿3,500",
    description: "เซ็ตความสูง ปรับค่าหนืด และชั่งบาลานซ์น้ำหนัก 4 ล้อตามสไตล์การขับขี่",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-background py-16 text-foreground lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              บริการศูนย์ช่วงล่างและตั้งศูนย์
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              ยังไม่ต้องซื้ออะไหล่ก็สามารถจองคิวเข้ามาตรวจเช็คหรือตั้งศูนย์ได้โดยตรง
            </p>
          </div>
          <Link
            href="/booking?mode=service"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>จองคิวบริการอู่</span>
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {WORKSHOP_SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <Link
                key={svc.title}
                href="/booking?mode=service"
                className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition hover:border-foreground/30"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background text-primary border border-border">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground transition group-hover:text-primary">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{svc.description}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="font-mono font-semibold text-foreground">{svc.price}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    จองคิว <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Scenario E: Not sure where to start? Talk to a Specialist */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-heading text-xl font-bold text-foreground">
              ยังไม่แน่ใจว่าจะเริ่มแต่งช่วงล่างหรือล้อชุดไหนดี?
            </h3>
            <p className="mt-1 text-sm text-muted">
              บอกรุ่นรถและสไตล์การขับขี่ของคุณ ทีมช่าง Ackermann ยินดีแนะนำชุดที่ลงตัวและคุ้มค่าที่สุดให้ฟรี
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>ปรึกษาช่างผ่าน LINE</span>
            </a>
            <Link
              href="/booking?mode=service"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground transition hover:border-foreground/40"
            >
              <span>จองเช็คช่วงล่างฟรี</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
