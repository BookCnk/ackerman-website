import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ProjectDetailClient from "@/components/showcase/ProjectDetailClient";
import { CATALOG_ITEMS, SHOWCASE_BUILDS } from "@/lib/mock-erp-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const build = SHOWCASE_BUILDS.find((b) => b.id === decoded);

  if (!build) {
    return { title: "Gallery — Ackermann Garage" };
  }

  return {
    title: `${build.title} — Build Sheet — Ackermann Garage`,
    description: build.summary,
  };
}

export default async function GalleryDetailPage({ params }: Props) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const build = SHOWCASE_BUILDS.find((b) => b.id === decoded);

  if (!build) {
    notFound();
  }

  const parts = build.partIds
    .map((id) => CATALOG_ITEMS.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="theme-dark min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20 pb-20 lg:pt-24">
        <ProjectDetailClient build={build} parts={parts} />
      </main>
      <Footer />
    </div>
  );
}
