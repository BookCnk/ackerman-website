import type { Metadata } from "next";
import { JetBrains_Mono, Kanit, Prompt } from "next/font/google";
import { BookingProvider } from "@/components/booking/BookingContext";
import { AuthProvider } from "@/components/auth/AuthContext";
import AuthModal from "@/components/auth/AuthModal";
import SlideOverDrawer from "@/components/booking/SlideOverDrawer";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ackermann Garage — ผู้เชี่ยวชาญด้านช่วงล่าง โช๊คอัพ เบรก ล้อฟอร์จ และยางสมรรถนะสูง",
  description:
    "Ackermann Garage ศูนย์วิศวกรรมช่วงล่าง โช๊คอัพ ระบบเบรก ล้อแม็กฟอร์จ ยางสมรรถนะสูง และตั้งศูนย์ 3D สำหรับรถยุโรป รถสปอร์ต และ Performance Car พร้อมระบบเช็คสต็อกและจองคิวติดตั้งออนไลน์",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${kanit.variable} ${prompt.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AuthProvider>
          <BookingProvider>
            {children}
            <SlideOverDrawer />
            <AuthModal />
          </BookingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
