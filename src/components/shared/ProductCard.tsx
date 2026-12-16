import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  formatBnNumber,
  formatBnPercent,
  getChangeInfo,
  getUnitLabel,
  type ChangeDir,
  type Product,
} from "@/lib/products";

const BADGE_STYLES: Record<ChangeDir, string> = {
  // red up, green down, gray flat (matches the reference market ticker)
  up: "bg-[#fdecec] text-[#d74747]",
  down: "bg-[#e7f6ec] text-[#078b47]",
  flat: "bg-[#f1f4f2] text-[#78847c]",
};

export function ChangeBadge({
  dir,
  pct,
  className,
}: {
  dir: ChangeDir;
  pct: number;
  className?: string;
}) {
  const arrow = dir === "up" ? "▲" : dir === "down" ? "▼" : "—";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        BADGE_STYLES[dir],
        className,
      )}
    >
      <span aria-hidden="true">{arrow}</span>
      <span>{formatBnPercent(pct)}%</span>
    </span>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const change = getChangeInfo(product);
  const unit = getUnitLabel(product.unit);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-[#e3ebe5] bg-white p-4 shadow-[0_1px_2px_rgba(16,40,24,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#b9d8c4] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078b47]/40 sm:p-5"
    >
      {/* Top: emoji + category pill */}
      <div className="flex items-start justify-between gap-2">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef6f0] text-[26px] leading-none"
        >
          {product.image || product.categoryIcon || "🛒"}
        </span>

        <span className="rounded-full bg-[#f1f6f2] px-2.5 py-1 text-[11px] font-medium text-[#5c6b61]">
          {product.categoryNameBn}
        </span>
      </div>

      {/* Name + unit */}
      <div className="mt-3">
        <h3 className="text-[17px] font-bold leading-snug text-[#202c26] transition-colors group-hover:text-[#078b47]">
          {product.nameBn}
        </h3>
        <p className="mt-1 text-sm text-[#78847c]">{unit}</p>
      </div>

      {/* Price row */}
      <div className="mt-auto pt-4">
        <div className="flex items-end justify-between gap-2 border-t border-[#edf1ed] pt-3">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#8a968d]">
              আজকের দাম
            </p>
            <p className="mt-0.5 text-lg font-extrabold leading-tight text-[#202c26]">
              {formatBnNumber(product.today)}{" "}
              <span className="text-[15px] font-bold">টাকা</span>
            </p>
          </div>

          <ChangeBadge
            dir={change.dir}
            pct={change.pct}
            className="mb-0.5"
          />
        </div>
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-2xl border border-[#e3ebe5] bg-white p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="h-12 w-12 rounded-xl bg-[#e9f0eb]" />
        <div className="h-6 w-14 rounded-full bg-[#eef3ef]" />
      </div>

      <div className="mt-4 h-5 w-2/3 rounded bg-[#e9f0eb]" />
      <div className="mt-2 h-3.5 w-1/3 rounded bg-[#eef3ef]" />

      <div className="mt-5 flex items-end justify-between gap-2 border-t border-[#edf1ed] pt-3">
        <div>
          <div className="h-3 w-16 rounded bg-[#eef3ef]" />
          <div className="mt-2 h-6 w-24 rounded bg-[#e9f0eb]" />
        </div>
        <div className="h-6 w-16 rounded-full bg-[#eef3ef]" />
      </div>
    </div>
  );
}
