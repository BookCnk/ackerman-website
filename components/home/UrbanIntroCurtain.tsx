"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";

/**
 * Precision BMW M4 (G82) Side-Profile Driving Loader
 * Inspired by Autobahn Thailand's kinetic preloader concept, crafted 100% natively
 * with an iconic G82 M4 Coupe silhouette, spinning forged wheels, stationary red 6-pot calipers,
 * laser headlight beam, and Rosso Corsa taillight trail.
 */
function BmwM4G82Svg() {
  return (
    <svg
      viewBox="0 0 640 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[460px] overflow-visible sm:max-w-[540px]"
      aria-hidden="true"
    >
      <defs>
        {/* Front BMW Laserlight Headlight Cone */}
        <linearGradient id="m4HeadlightBeam" x1="548" y1="108" x2="640" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Rear Rosso Corsa Taillight Trail */}
        <linearGradient id="m4TailTrail" x1="86" y1="98" x2="0" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#da291c" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#da291c" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#da291c" stopOpacity="0" />
        </linearGradient>

        {/* Metallic Obsidian G82 Body Fill */}
        <linearGradient id="m4BodyGrad" x1="320" y1="32" x2="320" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#353840" />
          <stop offset="45%" stopColor="#1e2026" />
          <stop offset="100%" stopColor="#111215" />
        </linearGradient>

        {/* Dark Tinted Coupe Glass */}
        <linearGradient id="m4GlassGrad" x1="290" y1="44" x2="290" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f1115" />
          <stop offset="100%" stopColor="#262b34" />
        </linearGradient>

        {/* Ground Shadow */}
        <radialGradient id="m4GroundShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dynamic Aero Speed Streaks */}
      <line
        x1="40"
        y1="42"
        x2="165"
        y2="42"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        className="animate-m4-streak"
      />
      <line
        x1="120"
        y1="26"
        x2="230"
        y2="26"
        stroke="#da291c"
        strokeOpacity="0.6"
        strokeWidth="1.4"
        className="animate-m4-streak"
        style={{ animationDelay: "0.35s" }}
      />
      <line
        x1="20"
        y1="142"
        x2="115"
        y2="142"
        stroke="#ffffff"
        strokeOpacity="0.18"
        strokeWidth="1"
        className="animate-m4-streak"
        style={{ animationDelay: "0.6s" }}
      />

      {/* Ground Shadow under Chassis */}
      <ellipse cx="320" cy="176" rx="238" ry="10" fill="url(#m4GroundShadow)" />

      {/* Chassis Group (Micro Suspension Float) */}
      <g className="animate-m4-chassis">
        {/* Rear Rosso Corsa Light Trail */}
        <polygon points="94,92 0,88 0,108 92,104" fill="url(#m4TailTrail)" />

        {/* Front Headlight Cone */}
        <polygon points="552,102 640,94 640,136 556,118" fill="url(#m4HeadlightBeam)" />

        {/* Main BMW M4 (G82) Coupe Sculpted Silhouette */}
        <path
          d="M 88 128
             L 84 114
             L 88 94
             C 90 88, 96 86, 108 84
             L 124 81
             L 146 77
             C 188 52, 232 39, 286 38
             C 332 37, 368 48, 412 75
             L 494 84
             C 528 88, 548 94, 558 104
             C 564 111, 566 122, 563 136
             L 556 144
             L 522 146
             C 518 112, 494 94, 464 94
             C 434 94, 410 112, 406 146
             L 234 146
             C 230 112, 206 94, 176 94
             C 146 94, 122 112, 118 146
             L 94 142
             Z"
          fill="url(#m4BodyGrad)"
          stroke="#e5e7eb"
          strokeOpacity="0.65"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Carbon Ducktail Trunk Lip (G82 Signature) */}
        <path
          d="M 92 84 L 114 78 L 122 81 L 96 87 Z"
          fill="#da291c"
        />

        {/* Front Carbon Lower Splitter */}
        <path
          d="M 526 146 L 566 144 L 569 149 L 524 150 Z"
          fill="#090a0c"
          stroke="#ffffff"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />

        {/* Rear Diffuser + Quad Exhaust Tip */}
        <path d="M 88 135 L 114 143 L 112 149 L 85 143 Z" fill="#090a0c" />
        <rect x="81" y="138" width="9" height="4" rx="1" fill="#d1d5db" />

        {/* G82 Side Skirt Blade */}
        <path d="M 234 143 L 406 143 L 404 148 L 236 148 Z" fill="#0d0e11" />

        {/* Fastback Coupe Greenhouse + Hofmeister Kink */}
        <path
          d="M 164 82
             C 202 58, 240 47, 286 46
             C 326 46, 358 55, 396 81
             L 310 83
             L 228 84
             C 202 84, 180 86, 164 82 Z"
          fill="url(#m4GlassGrad)"
          stroke="#9ca3af"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />

        {/* B-Pillar & Window Divider */}
        <line x1="286" y1="46" x2="279" y2="84" stroke="#181818" strokeWidth="4" />

        {/* M Aero Wing Mirror */}
        <path
          d="M 358 80 C 362 72, 372 71, 378 75 L 374 83 Z"
          fill="#1f2229"
          stroke="#e5e7eb"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* G82 M4 Front Fender Side Gill & Sharp Character Crease */}
        <path
          d="M 382 108 L 400 108 L 395 123 L 380 123 Z"
          fill="#0b0c0e"
          stroke="#da291c"
          strokeOpacity="0.8"
          strokeWidth="1"
        />
        <path
          d="M 134 94 C 218 96, 306 94, 384 95"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <path
          d="M 236 124 L 386 120"
          stroke="#ffffff"
          strokeOpacity="0.16"
          strokeWidth="1.1"
        />

        {/* Door Handle */}
        <rect x="252" y="96" width="16" height="3" rx="1.5" fill="#9ca3af" fillOpacity="0.7" />

        {/* G82 Laserlight Front Headlamp Accent */}
        <path
          d="M 526 98 L 555 103 L 552 109 L 522 104 Z"
          fill="#ffffff"
        />
        <path d="M 530 103 L 550 106" stroke="#38bdf8" strokeWidth="1.4" />

        {/* G82 Iconic Laser Taillight */}
        <path
          d="M 88 94 L 112 93 L 109 101 L 87 101 Z"
          fill="#da291c"
        />
      </g>

      {/* REAR WHEEL (Left: cx=176, cy=142) */}
      <g>
        {/* Tire */}
        <circle cx="176" cy="142" r="34" fill="#0d0e11" stroke="#374151" strokeWidth="2" />
        {/* Inner Barrel & Drilled Rotor */}
        <circle cx="176" cy="142" r="24" fill="#181b21" stroke="#6b7280" strokeWidth="1.2" />
        <circle cx="176" cy="142" r="17" fill="#262a33" stroke="#9ca3af" strokeOpacity="0.4" strokeWidth="1" />
        {/* Stationary Red Brembo 6-Pot Caliper */}
        <path
          d="M 189 130 C 195 135, 195 149, 189 154 L 184 150 C 188 146, 188 138, 184 134 Z"
          fill="#da291c"
        />
        {/* Spinning Forged Multi-Spoke Rim */}
        <g className="animate-m4-wheel">
          <circle cx="176" cy="142" r="24" stroke="#e5e7eb" strokeWidth="1.6" fill="none" />
          <line x1="176" y1="118" x2="176" y2="166" stroke="#e5e7eb" strokeWidth="2" />
          <line x1="152" y1="142" x2="200" y2="142" stroke="#e5e7eb" strokeWidth="2" />
          <line x1="159" y1="125" x2="193" y2="159" stroke="#e5e7eb" strokeWidth="1.8" />
          <line x1="193" y1="125" x2="159" y2="159" stroke="#e5e7eb" strokeWidth="1.8" />
          <circle cx="176" cy="142" r="5" fill="#181818" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      </g>

      {/* FRONT WHEEL (Right: cx=464, cy=142) */}
      <g>
        {/* Tire */}
        <circle cx="464" cy="142" r="34" fill="#0d0e11" stroke="#374151" strokeWidth="2" />
        {/* Inner Barrel & Drilled Rotor */}
        <circle cx="464" cy="142" r="24" fill="#181b21" stroke="#6b7280" strokeWidth="1.2" />
        <circle cx="464" cy="142" r="17" fill="#262a33" stroke="#9ca3af" strokeOpacity="0.4" strokeWidth="1" />
        {/* Stationary Red Brembo 6-Pot Caliper (Rear-facing front brake) */}
        <path
          d="M 451 129 C 444 134, 444 150, 451 155 L 456 150 C 452 146, 452 138, 456 134 Z"
          fill="#da291c"
        />
        {/* Spinning Forged Multi-Spoke Rim */}
        <g className="animate-m4-wheel">
          <circle cx="464" cy="142" r="24" stroke="#e5e7eb" strokeWidth="1.6" fill="none" />
          <line x1="464" y1="118" x2="464" y2="166" stroke="#e5e7eb" strokeWidth="2" />
          <line x1="440" y1="142" x2="488" y2="142" stroke="#e5e7eb" strokeWidth="2" />
          <line x1="447" y1="125" x2="481" y2="159" stroke="#e5e7eb" strokeWidth="1.8" />
          <line x1="481" y1="125" x2="447" y2="159" stroke="#e5e7eb" strokeWidth="1.8" />
          <circle cx="464" cy="142" r="5" fill="#181818" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
}

export default function UrbanIntroCurtain() {
  const pathname = usePathname();
  const { introReplayCount } = useBooking();
  const [phase, setPhase] = useState<"RUNNING" | "EXITING" | "HIDDEN">("HIDDEN");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (pathname !== "/") {
      setPhase("HIDDEN");
      return;
    }

    // Play once per tab session on fresh key, or whenever Replay Intro is clicked
    try {
      const hasPlayed = sessionStorage.getItem("ackermann_m4_intro_v1");
      if (hasPlayed && introReplayCount === 0) {
        setPhase("HIDDEN");
        return;
      }
      sessionStorage.setItem("ackermann_m4_intro_v1", "true");
    } catch {
      // Ignore storage errors
    }

    setPhase("RUNNING");
    setProgress(0);

    // Smooth 0% -> 100% progress animation over ~1.75s
    const startTime = performance.now();
    const duration = 1750;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Ease-out cubic for snappy motorsport feel
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const exitTimer = setTimeout(() => {
      setPhase("EXITING");
    }, 1850);

    const hideTimer = setTimeout(() => {
      setPhase("HIDDEN");
    }, 2450);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, [introReplayCount, pathname]);

  if (phase === "HIDDEN" || pathname !== "/") return null;

  const handleSkip = () => {
    setPhase("EXITING");
    setTimeout(() => setPhase("HIDDEN"), 400);
  };

  return (
    <div
      role="dialog"
      aria-label="Ackermann Garage BMW M4 G82 Loader"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6 text-foreground transition-transform duration-600 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        phase === "EXITING" ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Subtle Studio Backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(218,41,28,0.06)_0%,transparent_62%)]" />

      {/* Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 inline-flex items-center gap-1.5 border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-muted uppercase transition hover:border-foreground/50 hover:text-foreground"
      >
        <span>SKIP</span>
        <X className="h-3.5 w-3.5" />
      </button>

      {/* Center Stage: Crisp White Logo Pill (Black Logo) + Driving BMW M4 (G82) + Rolling Road */}
      <div className="relative flex w-full max-w-xl flex-col items-center">
        <div className="inline-flex rounded-sm bg-white px-4 py-2">
          <Image
            src="/logo.png"
            alt="Ackermann Garage"
            width={1774}
            height={887}
            priority
            className="h-8 w-auto brightness-0 sm:h-9"
          />
        </div>

        <p className="mt-2 font-mono text-[10px] font-semibold tracking-[0.26em] text-muted uppercase">
          BMW M4 COMPETITION (G82) · PRECISION SUSPENSION ATELIER
        </p>

        {/* M4 G82 Car Stage */}
        <div className="relative mt-6 flex w-full flex-col items-center overflow-hidden pt-2">
          <div
            className={`w-full flex justify-center transition-transform duration-500 ease-in ${
              phase === "EXITING" ? "translate-x-24 opacity-0" : "translate-x-0 opacity-100"
            }`}
          >
            <BmwM4G82Svg />
          </div>

          {/* Rolling Asphalt Road Track */}
          <div className="relative -mt-3 h-3 w-full max-w-[540px] overflow-hidden border-t border-border">
            <div className="animate-m4-road flex w-[200%] items-center gap-8 pt-1.5">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-0.5 shrink-0 ${
                    i % 4 === 0 ? "w-12 bg-primary/80" : "w-8 bg-foreground/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Telemetry Progress Bar & Live Percentage */}
        <div className="mt-7 w-full max-w-sm">
          <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tabular-nums">
            <span className="tracking-[0.18em] text-muted">
              {progress < 100 ? "CALIBRATING CHASSIS..." : "READY TO DRIVE"}
            </span>
            <span className="font-bold text-foreground">{progress}%</span>
          </div>

          <div className="mt-2 h-1 w-full overflow-hidden bg-surface-elevated">
            <div
              className="h-full bg-primary transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
