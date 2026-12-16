import {
  formatBnNumber,
  formatBnPercent,
  getChangeInfo,
  getShortUnitLabel,
  type Product,
} from "@/lib/products";

const API_URL = "https://openapi.programming-hero.com/api/bazardor/products";

async function getTickerProducts(): Promise<Product[]> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 },
    });

    if (!response.ok) return [];

    const payload: unknown = await response.json();

    if (Array.isArray(payload)) return payload as Product[];

    if (payload && typeof payload === "object") {
      const obj = payload as Record<string, unknown>;

      if (Array.isArray(obj.data)) return obj.data as Product[];
      if (Array.isArray(obj.products)) return obj.products as Product[];
    }

    return [];
  } catch (error) {
    console.error("Products fetch error:", error);
    return [];
  }
}

function TickerList({
  products,
  duplicate = false,
}: {
  products: Product[];
  duplicate?: boolean;
}) {
  return (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={duplicate ? "true" : undefined}
    >
      {products.map((product, index) => {
        const change = getChangeInfo(product);
        const unit = getShortUnitLabel(product.unit);
        const arrow =
          change.dir === "up" ? "▲" : change.dir === "down" ? "▼" : "—";
        const changeClass =
          change.dir === "up"
            ? "text-[#d74747]"
            : change.dir === "down"
              ? "text-[#078b47]"
              : "text-[#78847c]";

        return (
          <li
            key={`${duplicate ? "dup" : "main"}-${product.id ?? index}`}
            className="flex items-center gap-1.5 border-r border-[#edf1ed] px-4 py-2 text-sm whitespace-nowrap"
          >
            <span aria-hidden="true">
              {product.image || product.categoryIcon || "🛒"}
            </span>

            <span className="font-medium text-[#26332b]">
              {product.nameBn}
            </span>

            <span className="text-[#647068]">
              {formatBnNumber(product.today)} টাকা/{unit}
            </span>

            <span className={`font-semibold ${changeClass}`}>
              {arrow} {formatBnPercent(change.pct)}%
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default async function PriceTicker() {
  const products = await getTickerProducts();

  if (!products.length) return null;

  return (
    <section
      className="ticker overflow-hidden border-b border-[#e8eee9] bg-white"
      role="marquee"
      aria-label="আজকের দাম পরিবর্তনের তালিকা"
    >
      <div className="ticker-track">
        <TickerList products={products} />
        <TickerList products={products} duplicate />
      </div>
    </section>
  );
}
