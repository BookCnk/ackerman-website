# Ackermann Garage — Customer-Facing Website

เว็บไซต์หน้าร้านของ **Ackermann Garage** ศูนย์วิศวกรรมช่วงล่าง โช๊คอัพ ระบบเบรก ล้อแม็กฟอร์จ ยางสมรรถนะสูง และตั้งศูนย์ 3D สำหรับรถยุโรป รถสปอร์ต และ Performance Car

## Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (Semantic Design Tokens ใน `app/globals.css`, โทน Motorsport Engineering Luxury)
- **Typography:** `Kanit` (Heading), `Prompt` (Thai/Latin Body), `JetBrains Mono` (Technical Specs, SKU, Chassis Codes, Pricing)
- **Icons:** `lucide-react` (Vector Outline Icons)
- **Database / ERP Bridge:** Prisma ORM (PostgreSQL Outbox) + HMAC-authenticated ERP API Bridge

## Core Customer Journeys
1. **Home (`/`):** Intro Curtain (Ackermann), Fullscreen Hero + Quick 2-Step Vehicle Fitment Selector, Interactive Suspension & Fitment Studio, Core 4 Specialties (ช่วงล่าง/โช๊ค, เบรก, ล้อ, ยาง), Featured Builds และ Workshop Services
2. **Shop (`/shop` & `/shop/[id]`):** ค้นหาสินค้าและกรองตามรุ่นรถแบบไม่บังคับ, ป้ายยืนยัน Fitment, Category-Aware Technical Highlights, ตัวเลือกโหมดรับสินค้า (`ติดตั้งที่อู่` vs `จัดส่งทั่วประเทศ`), Quantity อัจฉริยะ (ล้อ/ยางเริ่มต้น 4 ชิ้น ปรับ 1/2/4 ได้)
3. **Gallery (`/gallery` & `/gallery/[slug]`):** แกลเลอรีผลงานพร้อมหน้า Project Detail แยกต่อคัน และ Interactive Build Sheet ที่เลือกแต่งตามทั้งชุดหรือติ๊กเฉพาะชิ้นเข้าตะกร้าได้
4. **Booking (`/booking`):** รองรับ 3 รูปแบบ (ติดตั้งอะไหล่ที่อู่, สั่งซื้อจัดส่งทั่วประเทศ, จองคิวตรวจเช็คช่วงล่าง/ตั้งศูนย์ล้วน) พร้อมคำนวณวันนัดตาม Pre-order Lead Time
5. **My Garage (`/garage` & `/track/[bookingNo]`):** ติดตามสถานะงานซ่อม 4 ขั้นตอนสดด้วยเลข Booking, จัดการรถของฉัน (My Vehicles), ประวัติจอง/ออเดอร์จัดส่ง, สินค้าที่บันทึกไว้ (Wishlist), โปรไฟล์และที่อยู่จัดส่ง

## Local Development
```bash
npm install
npm run dev
```
เปิดเว็บไซต์ที่ [http://localhost:3000](http://localhost:3000) หรือดับเบิลคลิก `start-web.bat` (Windows)
