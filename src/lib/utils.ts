import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number | null | undefined,
  currency: string = "NGN",
  options?: { showDecimal?: boolean }
): string {
  if (amount === null || amount === undefined) return "N/A";
  
  const currencyConfig: Record<string, { symbol: string; locale: string }> = {
    NGN: { symbol: "₦", locale: "en-NG" },
    USD: { symbol: "$", locale: "en-US" },
    GBP: { symbol: "£", locale: "en-GB" },
    EUR: { symbol: "€", locale: "en-EU" },
  };

  const config = currencyConfig[currency] || currencyConfig.NGN;
  
  const formatted = new Intl.NumberFormat(config.locale, {
    minimumFractionDigits: options?.showDecimal ? 2 : 0,
    maximumFractionDigits: options?.showDecimal ? 2 : 0,
  }).format(amount);

  return `${config.symbol}${formatted}`;
}

export function formatPropertyPrice(
  price: number | null | undefined,
  currency: string = "NGN",
  priceLabel?: string,
  paymentFrequency?: string
): string {
  if (priceLabel === "PRICE_ON_REQUEST") return "Price on Request";
  if (price === null || price === undefined) return "Price on Request";

  const formattedPrice = formatCurrency(price, currency);
  
  const frequencyLabels: Record<string, string> = {
    PER_MONTH: "/month",
    PER_YEAR: "/year",
    PER_WEEK: "/week",
    ONE_TIME: "",
  };

  const suffix = paymentFrequency ? (frequencyLabels[paymentFrequency] || "") : "";
  
  return `${formattedPrice}${suffix}`;
}
