"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Info, KeyRound, Lock, Mail, Phone, User, X } from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";

type AuthMode = "LOGIN_PHONE" | "LOGIN_EMAIL" | "REGISTER" | "FORGOT";

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, loginWithPhone, loginWithEmail, register } =
    useAuth();

  const [mode, setMode] = useState<AuthMode>("LOGIN_PHONE");
  const [phone, setPhone] = useState("089-456-7890");
  const [otp, setOtp] = useState("123456");
  const [email, setEmail] = useState("thanapat@ackermanngarage.com");
  const [password, setPassword] = useState("••••••••");
  const [name, setName] = useState("");
  const [plate, setPlate] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "LOGIN_PHONE") {
      await loginWithPhone(phone, otp);
    } else if (mode === "LOGIN_EMAIL") {
      await loginWithEmail(email, password);
    } else if (mode === "REGISTER") {
      await register({
        name: name || "ลูกค้า Ackermann",
        phone,
        email,
        licensePlate: plate,
      });
    } else if (mode === "FORGOT") {
      setForgotSent(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-sm bg-white px-2.5 py-1.5">
              <Image
                src="/logo.png"
                alt="Ackermann Garage"
                width={1774}
                height={887}
                className="h-6 w-auto brightness-0"
              />
            </div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              MEMBER
            </span>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="ปิดหน้าต่าง"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface-elevated text-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {/* Transparent Demo Auth Notice */}
          <div className="mb-4 flex items-start gap-2 rounded-md border border-border bg-background p-3 text-[11px] text-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              โหมดทดสอบสมาชิก (Demo Session): ข้อมูลบัญชีจัดเก็บในเบราว์เซอร์นี้เพื่อจำรถและที่อยู่จัดส่ง
            </span>
          </div>

          {/* Mode Tabs */}
          {mode !== "FORGOT" && (
            <div className="grid grid-cols-3 gap-1.5 rounded-md border border-border bg-background p-1 text-xs">
              <button
                type="button"
                onClick={() => setMode("LOGIN_PHONE")}
                className={`rounded-sm py-2 font-medium transition ${
                  mode === "LOGIN_PHONE"
                    ? "bg-primary text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                เบอร์โทร
              </button>
              <button
                type="button"
                onClick={() => setMode("LOGIN_EMAIL")}
                className={`rounded-sm py-2 font-medium transition ${
                  mode === "LOGIN_EMAIL"
                    ? "bg-primary text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                อีเมล
              </button>
              <button
                type="button"
                onClick={() => setMode("REGISTER")}
                className={`rounded-sm py-2 font-medium transition ${
                  mode === "REGISTER"
                    ? "bg-primary text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                สมัครสมาชิก
              </button>
            </div>
          )}

          {mode === "FORGOT" ? (
            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <h3 className="font-heading text-base font-semibold text-foreground">
                กู้คืนรหัสผ่าน (Password Recovery)
              </h3>
              {forgotSent ? (
                <div className="flex items-start gap-2.5 rounded-md border border-success/30 bg-success/10 p-3.5 text-xs text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>
                    ส่งคำขอกู้คืนรหัสผ่านจำลองไปยัง <strong>{email}</strong> เรียบร้อยแล้ว
                  </span>
                </div>
              ) : (
                <>
                  <p className="text-xs text-muted">
                    กรอกอีเมลที่ใช้สมัครสมาชิก ระบบจะส่งลิงก์ตั้งรหัสผ่านใหม่เมื่อเชื่อมต่อ Real Auth API
                  </p>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 text-sm text-foreground"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary text-sm font-semibold text-foreground"
                  >
                    ส่งลิงก์ตั้งรหัสผ่านใหม่
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  setForgotSent(false);
                  setMode("LOGIN_EMAIL");
                }}
                className="w-full text-center text-xs text-muted hover:text-foreground"
              >
                กลับไปหน้าเข้าสู่ระบบ
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {mode === "LOGIN_PHONE" && (
                <>
                  <div>
                    <label className="mb-1 block text-xs text-muted">เบอร์โทรศัพท์</label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 font-mono text-sm text-foreground"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">รหัส OTP (Demo: 123456)</label>
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                      <input
                        type="text"
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 font-mono text-sm text-foreground"
                      />
                    </div>
                  </div>
                </>
              )}

              {mode === "LOGIN_EMAIL" && (
                <>
                  <div>
                    <label className="mb-1 block text-xs text-muted">อีเมล</label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 text-sm text-foreground"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <label className="text-xs text-muted">รหัสผ่าน</label>
                      <button
                        type="button"
                        onClick={() => setMode("FORGOT")}
                        className="text-xs text-primary hover:underline"
                      >
                        ลืมรหัสผ่าน?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 text-sm text-foreground"
                      />
                    </div>
                  </div>
                </>
              )}

              {mode === "REGISTER" && (
                <>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="ชื่อ-นามสกุล *"
                      className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 text-sm text-foreground"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="เบอร์โทรศัพท์ *"
                      className="h-11 w-full rounded-md border border-border bg-surface-elevated pr-3 pl-9 font-mono text-sm text-foreground"
                    />
                  </div>
                  <input
                    type="text"
                    value={plate}
                    onChange={(e) => setPlate(e.target.value)}
                    placeholder="ทะเบียนรถ (ไม่บังคับ)"
                    className="h-11 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-foreground"
                  />
                </>
              )}

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover"
              >
                {mode === "REGISTER" ? "สร้างบัญชีสมาชิก" : "เข้าสู่ระบบ"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
