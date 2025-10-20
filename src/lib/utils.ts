import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: string | number): string {
  const numValue = typeof value === "string" ? parseFloat(value) : value;
  return numValue.toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// форматирует дату в формат день.месяц.год
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function getCurrencyFlag(currency: string): string {
  const flags: Record<string, string> = {
    USD: "🇺🇸",
    EUR: "🇪🇺",
    RUB: "🇷🇺",
    CNY: "🇨🇳",
    KGS: "🇰🇬",
    UZS: "🇺🇿",
    AUD: "🇦🇺",
    AZN: "🇦🇿",
    AMD: "🇦🇲",
    BYN: "🇧🇾",
    BRL: "🇧🇷",
    HUF: "🇭🇺",
    HKD: "🇭🇰",
    GEL: "🇬🇪",
    DKK: "🇩🇰",
    AED: "🇦🇪",
    INR: "🇮🇳",
    IRR: "🇮🇷",
    CAD: "🇨🇦",
    KWD: "🇰🇼",
    MYR: "🇲🇾",
    MXN: "🇲🇽",
    MDL: "🇲🇩",
    NOK: "🇳🇴",
    PLN: "🇵🇱",
    SAR: "🇸🇦",
    XDR: "🌐",
    SGD: "🇸🇬",
    TJS: "🇹🇯",
    THB: "🇹🇭",
    TRY: "🇹🇷",
    UAH: "🇺🇦",
    GBP: "🇬🇧",
    CZK: "🇨🇿",
    SEK: "🇸🇪",
    CHF: "🇨🇭",
    ZAR: "🇿🇦",
    KRW: "🇰🇷",
    JPY: "🇯🇵",
  };

  return flags[currency] || "🌍";
}
