"use client";

import { useEffect, useState } from "react";
import { ChevronDown, RefreshCw } from "lucide-react";

import ProductCard, {
  ProductCardSkeleton,
} from "@/components/shared/ProductCard";
import { getChangeInfo, getProducts, type Product } from "@/lib/products";

type SortValue = "default" | "asc" | "desc";

const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: "default", label: "ডিফল্ট" },
  { value: "asc", label: "দাম: কম থেকে বেশি" },
  { value: "desc", label: "দাম: বেশি থেকে কম" },
];

const GRID_CLASS =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

function SectionHeading({
  title,
  dotClassName,
  arrow,
  arrowClassName,
}: {
  title: string;
  dotClassName: string;
  arrow: string;
  arrowClassName: string;
}) {
  return (
    <h2 className="flex items-center gap-2.5 text-xl font-bold text-[#202c26] sm:text-2xl">
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClassName}`}
      />
      <span>{title}</span>
      <span aria-hidden="true" className={`text-base ${arrowClassName}`}>
        {arrow}
      </span>
    </h2>
  );
}

function SkeletonSection({
  count,
  showSort = false,
}: {
  count: number;
  showSort?: boolean;
}) {
  return (
    <section>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="h-7 w-52 animate-pulse rounded bg-[#e9f0eb]" />
          {showSort && (
            <div className="mt-2 h-4 w-64 max-w-full animate-pulse rounded bg-[#eef3ef]" />
          )}
        </div>
        {showSort && (
          <div className="h-10 w-full animate-pulse rounded-lg bg-[#eef3ef] sm:w-52" />
        )}
      </div>

      <div className={GRID_CLASS}>
        {Array.from({ length: count }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}

function ProductsSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <span className="sr-only">পণ্যের তথ্য লোড হচ্ছে...</span>
      <SkeletonSection count={6} />
      <SkeletonSection count={6} />
      <SkeletonSection count={8} showSort />
    </div>
  );
}

export default function HomeProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortValue>("default");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getProducts({ signal: controller.signal });

        if (!controller.signal.aborted) {
          setProducts(data);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof DOMException && err.name === "AbortError") return;

        console.error("Products API Error:", err);
        setError(
          "পণ্যের তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => controller.abort();
  }, [retryCount]);

  if (loading) {
    return <ProductsSkeleton />;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-base text-[#647068]">
          এই মুহূর্তে কোনো পণ্যের তথ্য পাওয়া যাচ্ছে না।
        </p>
      </div>
    );
  }

  const risers = products
    .filter((product) => getChangeInfo(product).dir === "up")
    .sort(
      (a, b) => getChangeInfo(b).pct - getChangeInfo(a).pct,
    )
    .slice(0, 6);

  const fallers = products
    .filter((product) => getChangeInfo(product).dir === "down")
    .sort(
      (a, b) => getChangeInfo(a).pct - getChangeInfo(b).pct,
    )
    .slice(0, 6);

  // Numeric sort on the price value — Bengali digits are display-only.
  const sortedProducts = [...products].sort((a, b) => {
    const priceA = Number(a.today);
    const priceB = Number(b.today);

    if (sort === "asc") return priceA - priceB;
    if (sort === "desc") return priceB - priceA;
    return 0;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Section A — Top 6 risers */}
      {risers.length > 0 && (
        <section aria-labelledby="risers-heading">
          <div className="mb-5">
            <div id="risers-heading">
              <SectionHeading
                title="আজ দাম বেড়েছে"
                dotClassName="bg-[#078b47]"
                arrow="▲"
                arrowClassName="text-[#078b47]"
              />
            </div>
          </div>

          <div className={GRID_CLASS}>
            {risers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Section B — Top 6 fallers */}
      {fallers.length > 0 && (
        <section aria-labelledby="fallers-heading">
          <div className="mb-5">
            <div id="fallers-heading">
              <SectionHeading
                title="আজ দাম কমেছে"
                dotClassName="bg-[#d74747]"
                arrow="▼"
                arrowClassName="text-[#d74747]"
              />
            </div>
          </div>

          <div className={GRID_CLASS}>
            {fallers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Section C — All products */}
      <section
        id="সব-পণ্য"
        aria-labelledby="all-products-heading"
        className="scroll-mt-24"
      >
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="all-products-heading"
              className="text-xl font-bold text-[#202c26] sm:text-2xl"
            >
              সব পণ্য
            </h2>
            <p className="mt-1 text-sm text-[#78847c] sm:text-[15px]">
              সব পণ্যের আজকের বাজার দাম এক নজরে
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="product-sort"
              className="text-sm font-medium text-[#46534a] whitespace-nowrap"
            >
              সাজান
            </label>

            <div className="relative w-full sm:w-auto">
              <select
                id="product-sort"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value as SortValue)
                }
                className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-[#dce5de] bg-white pl-3 pr-9 text-sm font-medium text-[#26332b] outline-none transition hover:border-[#b9d8c4] focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/15 sm:w-52"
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

        <div className={GRID_CLASS}>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
