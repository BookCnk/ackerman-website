"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, Mail, Phone, User } from "lucide-react";
import { useAuth } from "./AuthContext";

export default function LoginView() {
  const router = useRouter();
  const { isLoggedIn, user, loginWithPhone, loginWithEmail, register, logout } = useAuth();

  const [mode, setMode] = useState<"PHONE" | "EMAIL" | "REGISTER">("PHONE");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [plate, setPlate] = useState("");
  const [loading, setLoading] = useState(false);

  if (isLoggedIn && user) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <User className="h-7 w-7" />
        </div>
        <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">{user.name}</h2>
        <p className="mt-1 font-mono text-xs text-muted">{user.phone}</p>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            href="/garage"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            ไปที่ My Garage
          </Link>
          <Link
            href="/booking"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-background text-sm font-medium text-foreground"
          >
            จองคิวบริการอู่
          </Link>
          <button
            type="button"
            onClick={logout}
            className="pt-2 text-xs text-muted hover:text-primary"
          >
            ออกจากระบบ
          </button>
        </div>
      </div>
    );
  }

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setOtpSent(true);
        setOtp("882194");
      }, 400);
      return;
    }
    setLoading(true);
    await loginWithPhone(phone, otp);
    setLoading(false);
    router.push("/garage");
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await loginWithEmail(email, password);
    setLoading(false);
    router.push("/garage");
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await register({ name, phone, email, licensePlate: plate });
    setLoading(false);
    router.push("/garage");
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex rounded-sm bg-white px-3.5 py-2">
          <Image
            src="/logo.png"
            alt="Ackermann Garage"
            width={1774}
            height={887}
            className="h-8 w-auto brightness-0"
          />
        </div>
        <h2 className="mt-4 font-heading text-xl font-bold text-foreground">
          เข้าสู่ระบบสมาชิก
        </h2>
        <p className="mt-1 text-xs text-muted">
          จัดการรถของคุณ ดูประวัติการจอง และติดตามสถานะงานซ่อม
        </p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-1 rounded-lg bg-surface p-1 text-xs">
        {(
          [
            { id: "PHONE", label: "เบอร์โทร" },
            { id: "EMAIL", label: "อีเมล" },
            { id: "REGISTER", label: "สมัครสมาชิก" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-md py-2 font-semibold transition ${
              mode === tab.id
                ? "bg-background text-foreground shadow-xs"
                : "text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === "PHONE" && (
        <form onSubmit={handlePhoneSubmit} className="mt-5 space-y-3.5">
          <div className="relative">
            <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="เบอร์โทรศัพท์ (เช่น 089-456-7890)"
              className="h-11 w-full rounded-lg border border-border bg-surface pr-3 pl-9 font-mono text-sm text-foreground"
            />
          </div>

          {otpSent && (
            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="รหัส OTP"
                className="h-11 w-full rounded-lg border border-border bg-surface pr-3 pl-9 font-mono text-sm text-foreground"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
          >
            {loading ? "กำลังดำเนินการ..." : otpSent ? "ยืนยันเข้าสู่ระบบ" : "ขอรหัส OTP"}
          </button>
        </form>
      )}

      {mode === "EMAIL" && (
        <form onSubmit={handleEmailSubmit} className="mt-5 space-y-3.5">
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="อีเมล"
              className="h-11 w-full rounded-lg border border-border bg-surface pr-3 pl-9 text-sm text-foreground"
            />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="รหัสผ่าน"
              className="h-11 w-full rounded-lg border border-border bg-surface pr-3 pl-9 text-sm text-foreground"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
          >
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>
      )}

      {mode === "REGISTER" && (
        <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-3.5">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ชื่อ-นามสกุล *"
            className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="เบอร์โทรศัพท์ *"
            className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-mono text-sm text-foreground"
          />
          <input
            type="text"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            placeholder="ทะเบียนรถ (ไม่บังคับ)"
            className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
          >
            {loading ? "กำลังสร้างบัญชี..." : "สมัครสมาชิก"}
          </button>
        </form>
      )}
    </div>
  );
}
