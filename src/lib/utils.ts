import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCurrencySymbol(currency: string = "USD"): string {
  switch (currency.toUpperCase()) {
    case "INR":
      return "₹";
    case "EUR":
      return "€";
    case "GBP":
      return "£";
    case "JPY":
      return "¥";
    case "CAD":
    case "AUD":
    case "USD":
    default:
      return "$";
  }
}

export function formatCurrency(value: number, currency: string = "USD"): string {
  if (value === undefined || value === null || isNaN(value)) return "—";
  const isINR = currency.toUpperCase() === "INR";
  
  return new Intl.NumberFormat(isINR ? "en-IN" : "en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  if (value === undefined || value === null || isNaN(value)) return "0.00%";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatCompactNumber(value: number, currency?: string): string {
  if (value === undefined || value === null || isNaN(value)) return "—";
  const isINR = currency?.toUpperCase() === "INR";

  return new Intl.NumberFormat(isINR ? "en-IN" : "en-US", {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 2,
  }).format(value);
}
