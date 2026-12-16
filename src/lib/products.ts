export const API_BASE = "https://openapi.programming-hero.com/api/bazardor";

export type ChangeDir = "up" | "down" | "flat";

export interface ProductChange {
  dir?: ChangeDir | string;
  pct?: number | string;
}

export interface ProductMarket {
  market: string;
  division: string;
  min: number;
  max: number;
}

export interface Product {
  id: number | string;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon?: string;
  unit: string;
  image?: string;
  today: number;
  yesterday?: number;
  lastWeek?: number;
  lastMonth?: number;
  change?: ProductChange;
  markets?: ProductMarket[];
}

export interface Category {
  id: string;
  slug: string;
  nameBn: string;
  icon: string;
}

const UNIT_LABELS: Record<string, string> = {
  kg: "প্রতি কেজি",
  litre: "প্রতি লিটার",
  liter: "প্রতি লিটার",
  dozen: "প্রতি ডজন",
  piece: "প্রতি পিস",
  pcs: "প্রতি পিস",
};

const SHORT_UNIT_LABELS: Record<string, string> = {
  kg: "কেজি",
  litre: "লিটার",
  liter: "লিটার",
  dozen: "ডজন",
  piece: "পিস",
  pcs: "পিস",
};

export function getUnitLabel(unit: string | undefined): string {
  if (!unit) return "";
  return UNIT_LABELS[unit.toLowerCase()] ?? `প্রতি ${unit}`;
}

export function getShortUnitLabel(unit: string | undefined): string {
  if (!unit) return "";
  return SHORT_UNIT_LABELS[unit.toLowerCase()] ?? unit;
}

export function formatBnNumber(
  value: number | string | undefined,
  options: Intl.NumberFormatOptions = { maximumFractionDigits: 1 },
): string {
  if (value === undefined || value === null || value === "") return "—";

  const num = Number(value);
  if (!Number.isFinite(num)) return String(value);

  return new Intl.NumberFormat("bn-BD", options).format(num);
}

export function formatBnPercent(pct: number): string {
  return new Intl.NumberFormat("bn-BD", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(pct));
}

export function getChangeInfo(product: Product): {
  dir: ChangeDir;
  pct: number;
} {
  const raw = Number(product.change?.pct ?? 0);
  const pct = Number.isFinite(raw) ? raw : 0;

  if (pct === 0) return { dir: "flat", pct: 0 };

  const dir = product.change?.dir;
  if (dir === "up" || dir === "down") return { dir, pct };

  return { dir: pct > 0 ? "up" : "down", pct };
}

function extractArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.data)) return obj.data as T[];
    if (Array.isArray(obj.products)) return obj.products as T[];
  }
  return [];
}

export async function getProducts(options?: {
  signal?: AbortSignal;
}): Promise<Product[]> {
  const response = await fetch(`${API_BASE}/products`, {
    cache: "no-store",
    signal: options?.signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }

  const payload: unknown = await response.json();
  return extractArray<Product>(payload);
}

export async function getCategories(options?: {
  signal?: AbortSignal;
}): Promise<Category[]> {
  const response = await fetch(`${API_BASE}/categories`, {
    cache: "no-store",
    signal: options?.signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories (${response.status})`);
  }

  const payload: unknown = await response.json();
  return extractArray<Category>(payload);
}
