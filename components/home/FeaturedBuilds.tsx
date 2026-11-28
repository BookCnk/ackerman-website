import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHOWCASE_BUILDS } from "@/lib/mock-erp-data";

export default function FeaturedBuilds() {
  return (
    <section
      id="featured-builds"
      className="theme-dark border-y border-border bg-background py-16 text-foreground lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              BUILD GALLERY
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              ผลงานจริงจากรถลูกค้า
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              คลิกดูรายการอะไหล่ทั้งหมดในแต่ละคัน (Build Sheet) และเลือกแต่งตามได้ทันที
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-primary"
          >
            <span>ดูผลงานทั้งหมด</span>
            <ArrowRight className="h-4 w-4 text-primary" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SHOWCASE_BUILDS.slice(0, 3).map((build) => (
            <Link
              key={build.id}
              href={`/gallery/${encodeURIComponent(build.id)}`}
              className="group overflow-hidden rounded-xl border border-border bg-surface transition hover:border-foreground/30"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
                <Image
                  src={build.heroImage}
                  alt={build.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-muted">{build.vehicleLabel}</p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-foreground transition group-hover:text-primary">
                  {build.title}
                </h3>
                <p className="mt-2 line-clamp-1 text-xs text-muted">
                  {build.stanceSpecs.suspension}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  <span>ดูรายการอะไหล่ในคันนี้</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
