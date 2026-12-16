"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, RefreshCw } from "lucide-react";

import ProductCard, {
  ProductCardSkeleton,
} from "@/components/shared/ProductCard";
import {
  formatBnNumber,
  getCategories,
  getProducts,
  type Category,
  type Product,
} from "@/lib/products";

type SortValue = "default" | "asc" | "desc";

const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: "default", label: "ডিফল্ট" },
  { value: "asc", label: "দাম: কম থেকে বেশি" },
  { value: "desc", label: "দাম: বেশি থেকে কম" },
];

const GRID_CLASS = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

export function CategorySkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto w-full max-w-6xl px-4 py-6"
    >
      <span className="sr-only">ক্যাটাগরির পণ্য লোড হচ্ছে...</span>

      <div className="flex items-center gap-4 rounded-2xl border border-[#e3ebe5] bg-white p-5 sm:p-6">
        <div className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-[#e9f0eb]" />
        <div>
          <div className="h-7 w-28 animate-pulse rounded bg-[#e9f0eb]" />
          <div className="mt-2 h-4 w-52 max-w-full animate-pulse rounded bg-[#eef3ef]" />
        </div>
      </div>

      <div className="mb-5 mt-7 flex items-center justify-between gap-4">
        <div className="h-4 w-40 animate-pulse rounded bg-[#eef3ef]" />
        <div className="h-10 w-36 animate-pulse rounded-lg bg-[#eef3ef]" />
      </div>

      <div className={GRID_CLASS}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default function CategoryProducts({ slug }: { slug: string }) {
  const [category, setCategory] = useState<Category | undefined>(undefined);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortValue>("default");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadCategory = async () => {
      setLoading(true);
      setError(null);

      try {
        const [allProducts, categories] = await Promise.all([
          getProducts({ signal: controller.signal }),
          getCategories({ signal: controller.signal }),
        ]);

        if (controller.signal.aborted) return;

        const matchedCategory = categories.find(
          (item) => item.slug.toLowerCase() === slug.toLowerCase(),
        );

        const categoryProducts = allProducts.filter(
          (product) => product.category.toLowerCase() === slug.toLowerCase(),
        );

        setCategory(matchedCategory);
        setProducts(categoryProducts);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof DOMException && err.name === "AbortError") return;

        console.error("Category API Error:", err);
        setError(
          "ক্যাটাগরির তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadCategory();

    return () => controller.abort();
  }, [slug, retryCount]);

  if (loading) {
    return <CategorySkeleton />;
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

  if (!category && products.length === 0) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-[#e3ebe5] bg-white px-6 py-10 text-center shadow-sm">
          <p className="text-6xl font-extrabold leading-none text-[#078b47]">
            ৪০৪
          </p>
          <h1 className="mt-4 text-xl font-bold text-[#202c26] sm:text-2xl">
            ক্যাটাগরিটি খুঁজে পাওয়া যায়নি
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#647068]">
            আপনি যে ক্যাটাগরিটি খুঁজছেন সেটি নেই অথবা সরিয়ে ফেলা হয়েছে।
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

  const categoryName = category?.nameBn ?? products[0]?.categoryNameBn ?? slug;
  const categoryIcon =
    category?.icon ?? products[0]?.categoryIcon ?? "🛒";

  const sortedProducts = [...products].sort((a, b) => {
    const priceA = Number(a.today);
    const priceB = Number(b.today);

    if (sort === "asc") return priceA - priceB;
    if (sort === "desc") return priceB - priceA;
    return 0;
  });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      {/* Category header */}
      <section className="flex items-center gap-4 rounded-2xl border border-[#e3ebe5] bg-white p-5 shadow-[0_1px_2px_rgba(16,40,24,0.04)] sm:p-6">
        <span
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#e3ebe5] bg-white text-3xl leading-none shadow-[0_1px_2px_rgba(16,40,24,0.04)]"
        >
          {categoryIcon}
        </span>

        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-[#202c26] sm:text-[28px]">
            {categoryName}
          </h1>
          <p className="mt-1 text-sm text-[#78847c] sm:text-[15px]">
            {formatBnNumber(products.length)}টি পণ্যের আজকের দাম ও পরিবর্তন
          </p>
        </div>
      </section>

      {/* Count + sort row */}
      <div className="mb-5 mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#647068] sm:text-[15px]">
          মোট {formatBnNumber(products.length)}টি পণ্য দেখানো হচ্ছে
        </p>

        <div className="flex items-center gap-2">
          <label
            htmlFor="category-sort"
            className="whitespace-nowrap text-sm font-medium text-[#46534a]"
          >
            সাজান
          </label>

          <div className="relative w-full sm:w-48">
            <select
              id="category-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortValue)}
              className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-[#dce5de] bg-white pl-3 pr-9 text-sm font-medium text-[#26332b] outline-none transition hover:border-[#b9d8c4] focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/15"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#68736b]"
            />
          </div>
        </div>
      </div>

      {/* Products */}
      {sortedProducts.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-[#e3ebe5] bg-white px-6 py-12 text-center">
          <p className="text-6xl font-extrabold leading-none text-[#078b47]">
            ৪০৪
          </p>
          <h2 className="mt-4 text-xl font-bold text-[#202c26]">
            এই ক্যাটাগরিতে কোনো পণ্য নেই
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#647068]">
            এই ক্যাটাগরিতে এই মুহূর্তে কোনো পণ্যের তথ্য পাওয়া যাচ্ছে না।
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
          >
            হোম পেজে ফিরে যান
          </Link>
        </div>
      ) : (
        <div className={GRID_CLASS}>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
