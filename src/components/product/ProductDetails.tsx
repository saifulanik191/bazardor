"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

import { ChangeBadge } from "@/components/shared/ProductCard";
import {
  formatBnNumber,
  formatBnPercent,
  getChangeInfo,
  getProducts,
  getShortUnitLabel,
  getUnitLabel,
  type Product,
} from "@/lib/products";

function formatBnPrice(value: number): string {
  if (Number.isInteger(value)) {
    return formatBnNumber(value, { maximumFractionDigits: 0 });
  }

  return formatBnNumber(value, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto w-full max-w-6xl px-4 py-6"
    >
      <span className="sr-only">পণ্যের বিস্তারিত তথ্য লোড হচ্ছে...</span>

      <div className="h-4 w-44 animate-pulse rounded bg-[#e9f0eb]" />

      <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-[#e3ebe5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 animate-pulse rounded-xl bg-[#e9f0eb]" />
          <div>
            <div className="h-7 w-32 animate-pulse rounded bg-[#e9f0eb]" />
            <div className="mt-2 h-4 w-32 animate-pulse rounded bg-[#eef3ef]" />
            <div className="mt-2 h-4 w-56 max-w-full animate-pulse rounded bg-[#eef3ef]" />
          </div>
        </div>
        <div className="h-24 w-full animate-pulse rounded-xl bg-[#eef3ef] sm:w-36" />
      </div>

      <div className="mt-5 rounded-2xl border border-[#e3ebe5] bg-white p-5 sm:p-6">
        <div className="h-6 w-40 animate-pulse rounded bg-[#e9f0eb]" />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-xl bg-[#eef3ef]"
            />
          ))}
        </div>
        <div className="mt-6 h-5 w-48 animate-pulse rounded bg-[#e9f0eb]" />
        <div className="mt-3 h-72 animate-pulse rounded-xl bg-[#eef3ef]" />
      </div>
    </div>
  );
}

export default function ProductDetails({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        const products = await getProducts({ signal: controller.signal });

        if (controller.signal.aborted) return;

        const matched = products.find(
          (item) => item.slug.toLowerCase() === slug.toLowerCase(),
        );

        setProduct(matched ?? null);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof DOMException && err.name === "AbortError") return;

        console.error("Product API Error:", err);
        setError(
          "পণ্যের বিস্তারিত তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProduct();

    return () => controller.abort();
  }, [slug, retryCount]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <div
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-[#f3d6d6] bg-[#fdf5f5] px-6 py-8 text-center"
        >
          <p className="text-base font-semibold text-[#b93a3a]">{error}</p>
          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
          >
            <RefreshCw size={16} />
            আবার চেষ্টা করুন
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-[#e3ebe5] bg-white px-6 py-10 text-center shadow-sm">
          <p className="text-6xl font-extrabold leading-none text-[#078b47]">
            ৪০৪
          </p>
          <h1 className="mt-4 text-xl font-bold text-[#202c26] sm:text-2xl">
            পণ্যটি খুঁজে পাওয়া যায়নি
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#647068]">
            আপনি যে পণ্যটি খুঁজছেন সেটি নেই অথবা সরিয়ে ফেলা হয়েছে।
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
          >
            হোম পেজে ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  const change = getChangeInfo(product);
  const shortUnit = getShortUnitLabel(product.unit);
  const unitLabel = getUnitLabel(product.unit);
  const markets = product.markets ?? [];

  const lowestPrice =
    markets.length > 0
      ? Math.min(...markets.map((market) => market.min))
      : Number(product.today);
  const highestPrice =
    markets.length > 0
      ? Math.max(...markets.map((market) => market.max))
      : Number(product.today);

  const marketRows = markets
    .map((market, index) => ({
      ...market,
      average: (market.min + market.max) / 2,
      originalIndex: index,
    }))
    .sort(
      (a, b) => a.average - b.average || a.originalIndex - b.originalIndex,
    );

  const changePhrase =
    change.dir === "up"
      ? "বেড়েছে"
      : change.dir === "down"
        ? "কমেছে"
        : "অপরিবর্তিত আছে";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      {/* Breadcrumb */}
      <nav
        aria-label="ব্রেডক্রাম্ব"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-[#78847c]"
      >
        <Link href="/" className="transition hover:text-[#078b47]">
          হোম
        </Link>
        <span aria-hidden="true">›</span>
        <Link
          href={`/category/${product.category}`}
          className="transition hover:text-[#078b47]"
        >
          {product.categoryNameBn}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="text-[#46534a]">{product.nameBn}</span>
      </nav>

      {/* Product header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#e3ebe5] bg-white p-5 shadow-[0_1px_2px_rgba(16,40,24,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#eef6f0] text-3xl leading-none"
          >
            {product.image || product.categoryIcon || "🛒"}
          </span>

          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight text-[#202c26] sm:text-[28px]">
              {product.nameBn}
            </h1>
            <p className="mt-1 text-sm text-[#647068]">
              {unitLabel} <span aria-hidden="true">·</span>{" "}
              {product.categoryNameBn}
            </p>
            <p className="mt-1 text-sm text-[#78847c]">
              গতকালের তুলনায় আজ দাম {changePhrase}
              {change.dir !== "flat" && (
                <>
                  {" "}
                  <span className="font-semibold text-[#46534a]">
                    {formatBnPercent(change.pct)}%
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center rounded-xl border border-[#e3ebe5] bg-[#f7faf8] px-5 py-3 text-center sm:min-w-[132px]">
          <p className="text-xs font-medium text-[#78847c]">আজকের দাম</p>
          <p className="mt-1 text-2xl font-extrabold leading-none text-[#202c26]">
            {formatBnNumber(product.today)}
          </p>
          <p className="mt-1 text-xs text-[#78847c]">
            টাকা /{shortUnit}
          </p>
          <ChangeBadge dir={change.dir} pct={change.pct} className="mt-2" />
        </div>
      </section>

      {/* Price summary */}
      <section className="mt-5 rounded-2xl border border-[#e3ebe5] bg-white p-5 shadow-[0_1px_2px_rgba(16,40,24,0.04)] sm:p-6">
        <h2 className="text-lg font-bold text-[#202c26]">দামের সারসংক্ষেপ</h2>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#e3ebe5] p-4">
            <p className="text-xs font-medium text-[#78847c]">সর্বনিম্ন দাম</p>
            <p className="mt-1.5 text-xl font-extrabold text-[#078b47]">
              {formatBnNumber(lowestPrice)} টাকা
            </p>
            <p className="mt-1 text-xs text-[#8a968d]">
              সবচেয়ে কম দামের বাজার
            </p>
          </div>

          <div className="rounded-xl border border-[#e3ebe5] p-4">
            <p className="text-xs font-medium text-[#78847c]">সর্বাধিক দাম</p>
            <p className="mt-1.5 text-xl font-extrabold text-[#d74747]">
              {formatBnNumber(highestPrice)} টাকা
            </p>
            <p className="mt-1 text-xs text-[#8a968d]">
              সবচেয়ে বেশি দামের বাজার
            </p>
          </div>

          <div className="rounded-xl border border-[#e3ebe5] p-4">
            <p className="text-xs font-medium text-[#78847c]">গড় দাম</p>
            <p className="mt-1.5 text-xl font-extrabold text-[#202c26]">
              {formatBnNumber(product.today)} টাকা
            </p>
            <p className="mt-1 text-xs text-[#8a968d]">
              প্রতি {shortUnit} হিসেবে
            </p>
          </div>
        </div>

        <h3 className="mt-6 text-base font-bold text-[#202c26]">
          বাজারভিত্তিক আজকের দাম
        </h3>

        {marketRows.length === 0 ? (
          <p className="mt-3 rounded-xl border border-[#e3ebe5] px-4 py-6 text-center text-sm text-[#78847c]">
            এই পণ্যের বাজারভিত্তিক দামের তথ্য পাওয়া যায়নি।
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-xl border border-[#e3ebe5]">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-[#f7faf8] text-xs text-[#78847c] sm:text-sm">
                <tr>
                  <th className="px-4 py-3 font-semibold">বাজার</th>
                  <th className="px-4 py-3 font-semibold">বিভাগ</th>
                  <th className="px-4 py-3 font-semibold">সর্বনিম্ন</th>
                  <th className="px-4 py-3 font-semibold">সর্বাধিক</th>
                  <th className="px-4 py-3 font-semibold">গড়</th>
                </tr>
              </thead>
              <tbody>
                {marketRows.map((market) => (
                  <tr
                    key={`${market.market}-${market.originalIndex}`}
                    className="border-t border-[#edf1ed] even:bg-[#fbfcfb]"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-[#26332b]">
                      {market.market}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#647068]">
                      {market.division}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#26332b]">
                      {formatBnNumber(market.min)} টাকা
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#26332b]">
                      {formatBnNumber(market.max)} টাকা
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#26332b]">
                      {formatBnPrice(market.average)} টাকা
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Back to category */}
      <div className="mt-5">
        <Link
          href={`/category/${product.category}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#078b47] transition hover:text-[#06783e]"
        >
          <span aria-hidden="true">{product.categoryIcon || "🛒"}</span>
          সব {product.categoryNameBn}
        </Link>
      </div>
    </div>
  );
}
