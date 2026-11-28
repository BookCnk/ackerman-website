/**
 * Strict formatting utilities for Ackermann Garage.
 * - Dates: DD/MM/YYYY (Asia/Bangkok)
 * - DateTime: DD/MM/YYYY (HH.mm) — 24-hour format, NO seconds
 * - Currency: THB with tabular-nums friendly formatting
 */

const BANGKOK_TZ = "Asia/Bangkok";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function getBangkokParts(date: Date): {
  day: string;
  month: string;
  year: string;
  hour: string;
  minute: string;
} {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: BANGKOK_TZ,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }

  return {
    day: map.day || pad2(date.getDate()),
    month: map.month || pad2(date.getMonth() + 1),
    year: map.year || String(date.getFullYear()),
    hour: map.hour === "24" ? "00" : map.hour || pad2(date.getHours()),
    minute: map.minute || pad2(date.getMinutes()),
  };
}

/**
 * Formats an ISO string, YYYY-MM-DD string, or Date into DD/MM/YYYY.
 * Never returns YYYY-MM-DD.
 */
export function formatDateTH(input: string | Date | null | undefined): string {
  if (!input) return "-";
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (/^\d{2}\/\d{2}\/\d{4}/.test(trimmed)) {
      return trimmed.slice(0, 10);
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      const [y, m, d] = trimmed.split("-");
      return `${d}/${m}/${y}`;
    }
  }
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  const { day, month, year } = getBangkokParts(date);
  return `${day}/${month}/${year}`;
}

/**
 * Formats an ISO string or Date into DD/MM/YYYY (HH.mm) — strict 24h, no seconds.
 */
export function formatDateTimeTH(input: string | Date | null | undefined): string {
  if (!input) return "-";
  if (typeof input === "string" && /^\d{2}\/\d{2}\/\d{4}\s*\(\d{2}\.\d{2}\)$/.test(input.trim())) {
    return input.trim();
  }
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  const { day, month, year, hour, minute } = getBangkokParts(date);
  return `${day}/${month}/${year} (${hour}.${minute})`;
}

export function formatTHB(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `฿${Math.round(safe).toLocaleString("en-US")}`;
}
