import UrbanIntroCurtain from "@/components/home/UrbanIntroCurtain";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import EditorialTopSections from "@/components/home/EditorialTopSections";
import EditorialBottomSections from "@/components/home/EditorialBottomSections";
import Footer from "@/components/home/Footer";

const AUTO_REPAIR_JSONLD = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Ackermann Garage",
  description:
    "ศูนย์วิศวกรรมช่วงล่าง โช๊คอัพ ระบบเบรก ล้อแม็กฟอร์จ ยางสมรรถนะสูง และตั้งศูนย์ 3D สำหรับรถยุโรป รถสปอร์ต และ Performance Car",
  telephone: "+66-2-123-4567",
  email: "contact@ackerman.co.th",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 ถนนสุขุมวิท แขวงคลองเตย",
    addressLocality: "คลองเตย",
    addressRegion: "กรุงเทพมหานคร",
    postalCode: "10110",
    addressCountry: "TH",
  },
  openingHours: "Mo-Sa 09:00-18:30",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(AUTO_REPAIR_JSONLD) }}
      />
      <UrbanIntroCurtain />

      {/* Preserved Top Navigation Bar (All original menu items & actions intact) */}
      <Header />

      <main>
        {/* 1. Ferrari Cinematic Editorial Full-Bleed Hero */}
        <Hero />

        {/* 2–5. Latest Work, Select Your Vehicle, Official Brands, Ackermann Journal */}
        <EditorialTopSections />

        {/* 6–10. Philosophy, Workshop Standards, Client Trust, FAQ, Contact & Appointment */}
        <EditorialBottomSections />
      </main>

      <Footer />
    </>
  );
}
