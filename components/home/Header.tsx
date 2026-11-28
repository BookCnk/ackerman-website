"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CarFront,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  ShoppingBag,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";
import { useAuth } from "@/components/auth/AuthContext";
import { VEHICLES } from "@/lib/mock-erp-data";

const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Booking" },
  { href: "/garage", label: "Garage" },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    totalCartCount,
    selectedVehicleId,
    setSelectedVehicleId,
    setIsCartDrawerOpen,
    setInspectedBuildId,
    replayIntro,
  } = useBooking();

  const { isLoggedIn, user, openAuthModal, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [selectedMake, setSelectedMake] = useState<string | null>(null);
  const [quickSearch, setQuickSearch] = useState("");

  const currentVehicle = VEHICLES.find((v) => v.id === selectedVehicleId);
  const makes = useMemo(() => Array.from(new Set(VEHICLES.map((v) => v.make))), []);
  const modelsForSelectedMake = useMemo(
    () => (selectedMake ? VEHICLES.filter((v) => v.make === selectedMake) : []),
    [selectedMake]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [pathname]);

  // Always crisp light top bar so the black Ackermann logo is 100% sharp on every single page
  const useDarkHeader = false;

  const handleSelectVehicle = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setVehicleModalOpen(false);
    setSelectedMake(null);
    if (pathname === "/shop") {
      router.push(
        vehicleId === "ALL" ? "/shop" : `/shop?vehicle=${encodeURIComponent(vehicleId)}`
      );
    } else if (vehicleId !== "ALL") {
      router.push(`/shop?vehicle=${encodeURIComponent(vehicleId)}`);
    }
  };

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickSearch.trim();
    setSearchModalOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const isActiveNav = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className="theme-light fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 text-foreground backdrop-blur-md transition-colors duration-200"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image
              src="/logo.png"
              alt="Ackermann Garage"
              width={1774}
              height={887}
              priority
              className="h-8 w-auto brightness-0 sm:h-9"
            />
          </Link>

          {/* 5 Clean English Primary Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const active = isActiveNav(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-md px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "text-foreground font-semibold"
                      : "text-muted hover:bg-surface hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-[15px] h-0.5 bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Vehicle Pill */}
            <button
              type="button"
              onClick={() => {
                setSelectedMake(currentVehicle?.make || null);
                setVehicleModalOpen(true);
              }}
              className={`hidden h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition md:inline-flex ${
                currentVehicle
                  ? "border-primary/40 bg-primary/10 text-foreground"
                  : "border-border bg-surface text-muted hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <CarFront className={`h-4 w-4 ${currentVehicle ? "text-primary" : "text-muted"}`} />
              <span className="max-w-[140px] truncate">
                {currentVehicle
                  ? `${currentVehicle.make} ${currentVehicle.model}`
                  : "เลือกรุ่นรถ"}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-muted" />
            </button>

            {/* Replay Intro (Subtle on Homepage) */}
            {pathname === "/" && (
              <button
                type="button"
                onClick={replayIntro}
                aria-label="เล่น Intro อีกครั้ง"
                title="เล่น Intro อีกครั้ง"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition hover:border-primary/40 hover:text-foreground xl:inline-flex"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Search */}
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="ค้นหาสินค้า"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition hover:border-foreground/30 hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Cart */}
            <button
              type="button"
              onClick={() => {
                setInspectedBuildId(null);
                setIsCartDrawerOpen(true);
              }}
              aria-label="ตะกร้าสินค้า"
              className="relative inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3 text-xs font-medium text-foreground transition hover:border-foreground/30"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">ตะกร้า</span>
              {totalCartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-mono text-[11px] font-semibold text-white tabular-nums">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Account */}
            {isLoggedIn && user ? (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen((v) => !v)}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-2.5 text-xs font-medium text-foreground"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-white">
                    {user.name.charAt(0)}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-lg border border-border bg-background p-1.5 text-foreground shadow-xl">
                    <div className="border-b border-border px-3 py-2">
                      <p className="truncate text-xs font-semibold">{user.name}</p>
                      <p className="font-mono text-[11px] text-muted">{user.phone}</p>
                    </div>
                    <Link
                      href="/garage"
                      onClick={() => setUserDropdownOpen(false)}
                      className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-xs transition hover:bg-surface"
                    >
                      <Wrench className="h-3.5 w-3.5 text-primary" />
                      My Garage
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-primary transition hover:bg-primary/10"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      ออกจากระบบ
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={openAuthModal}
                aria-label="เข้าสู่ระบบ"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition hover:border-foreground/30 hover:text-foreground sm:inline-flex"
              >
                <User className="h-4 w-4" />
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="เปิดเมนู"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 pt-3 pb-6 text-foreground lg:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSelectedMake(currentVehicle?.make || null);
                setVehicleModalOpen(true);
              }}
              className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-left text-sm"
            >
              <span className="flex items-center gap-2.5">
                <CarFront className="h-4 w-4 text-primary" />
                <span className="font-medium">
                  {currentVehicle
                    ? `${currentVehicle.make} ${currentVehicle.model} (${currentVehicle.chassisCode})`
                    : "เลือกรุ่นรถของคุณ"}
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-muted" />
            </button>

            <nav className="mt-3 flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = isActiveNav(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-border pt-4">
              {!isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal();
                  }}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface text-sm font-medium"
                >
                  <User className="h-4 w-4 text-primary" />
                  เข้าสู่ระบบ / สมัครสมาชิก
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-xs font-medium text-primary hover:bg-primary/10"
                >
                  <LogOut className="h-4 w-4" />
                  ออกจากระบบ ({user?.name})
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Clean Light Vehicle Selector Modal / Mobile Bottom Sheet */}
      {vehicleModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setVehicleModalOpen(false)}
        >
          <div
            className="flex max-h-[82vh] w-full flex-col overflow-hidden rounded-t-2xl border border-border bg-background text-foreground shadow-2xl sm:max-w-lg sm:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="font-heading text-lg font-semibold">เลือกรุ่นรถของคุณ</h2>
                <p className="text-xs text-muted">เพื่อกรองอะไหล่ช่วงล่าง ล้อ และเบรกที่ตรงรุ่น</p>
              </div>
              <button
                type="button"
                onClick={() => setVehicleModalOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="clean-modal-scrollbar overflow-y-auto p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted">1. เลือกยี่ห้อรถ</span>
                {selectedVehicleId !== "ALL" && (
                  <button
                    type="button"
                    onClick={() => handleSelectVehicle("ALL")}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    ดูสินค้าทุกรุ่น
                  </button>
                )}
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {makes.map((make) => (
                  <button
                    key={make}
                    type="button"
                    onClick={() => setSelectedMake(make)}
                    className={`h-11 rounded-lg border px-3 text-sm font-medium transition ${
                      selectedMake === make
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-surface text-foreground hover:border-foreground/30"
                    }`}
                  >
                    {make}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <span className="text-xs font-semibold text-muted">2. เลือกรุ่นและรหัสตัวถัง</span>
                {!selectedMake ? (
                  <p className="mt-2.5 rounded-lg bg-surface px-4 py-6 text-center text-xs text-muted">
                    เลือกยี่ห้อรถด้านบนก่อน
                  </p>
                ) : (
                  <div className="mt-2.5 flex flex-col gap-2">
                    {modelsForSelectedMake.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => handleSelectVehicle(v.id)}
                        className={`flex min-h-12 items-center justify-between rounded-lg border px-4 py-2.5 text-left transition ${
                          selectedVehicleId === v.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-surface hover:border-foreground/30"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {v.make} {v.model}
                          </p>
                          <p className="text-xs text-muted">
                            {v.submodel} · ปี {v.year}
                          </p>
                        </div>
                        <span className="rounded-md bg-background px-2.5 py-1 font-mono text-xs font-semibold text-primary border border-border">
                          {v.chassisCode}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean Search Modal */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-xs sm:pt-28"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleQuickSearchSubmit} className="flex items-center gap-3 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-primary" />
              <input
                type="text"
                autoFocus
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="ค้นหาโช๊คอัพ, ล้อแม็ก, เบรก, ยาง หรือรุ่นรถ (เช่น Öhlins, KW, BBS, G80)..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="border-t border-border bg-surface px-4 py-3">
              <p className="text-[11px] font-medium text-muted">คำค้นหายอดนิยม</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Öhlins", "KW V3", "Brembo", "BBS FI-R", "RAYS TE37", "Michelin PS5"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setSearchModalOpen(false);
                        router.push(`/shop?q=${encodeURIComponent(term)}`);
                      }}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground transition hover:border-primary hover:text-primary"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
