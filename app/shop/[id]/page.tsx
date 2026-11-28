import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import { getProductById } from "@/lib/erp-client";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id).trim();
  const item = await getProductById(decodedId);

  if (!item) {
    return {
      title: "Shop — Ackermann Garage",
    };
  }

  return {
    title: `${item.name} (${item.brand}) — Ackermann Garage`,
    description: `เช็คราคา สเปกเทคนิค และความเข้ากันได้ของ ${item.name} แบรนด์ ${item.brand} พร้อมตัวเลือกติดตั้งที่อู่ Ackermann Garage หรือจัดส่งทั่วประเทศ`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id).trim();

  const lower = decodedId.toLowerCase();
  if (lower === "wheels" || lower === "wheel" || lower === "ล้อ" || lower === "ล้อแม็กซ์") {
    redirect("/shop?category=Wheels");
  }
  if (lower === "tires" || lower === "tire" || lower === "ยาง" || lower === "ยางรถยนต์") {
    redirect("/shop?category=Tires");
  }
  if (lower === "brakes" || lower === "brake" || lower === "เบรก") {
    redirect("/shop?category=Brakes+Calipers");
  }
  if (lower === "exhaust" || lower === "ท่อ") {
    redirect("/shop?category=Exhaust");
  }
  if (lower === "suspension" || lower === "shock" || lower === "ช่วงล่าง") {
    redirect("/shop?category=Shock+Absorbers");
  }

  const item = await getProductById(decodedId);

  if (!item) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    sku: item.sku,
    brand: {
      "@type": "Brand",
      name: item.brand,
    },
    image: item.image,
    offers: {
      "@type": "Offer",
      priceCurrency: "THB",
      price: item.partPrice,
      availability:
        item.stockStatus === "IN_STOCK"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Header />
      <main className="min-h-screen bg-background pt-20 pb-28 lg:pt-24 lg:pb-16">
        <ProductDetailClient item={item} />
      </main>
      <Footer />
    </>
  );
}
