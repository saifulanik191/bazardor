import Marquee from "react-fast-marquee";

type Product = {
  id?: string | number;
  nameBn?: string;
  name?: string;
  title?: string;
  price?: number | string;
  currentPrice?: number | string;
  averagePrice?: number | string;
  unit?: string;
  unitBn?: string;
  icon?: string;
  emoji?: string;
  changePercent?: number | string;
  priceChangePercent?: number | string;
  priceChange?: number | string;
  change?: number | string;
};

const API_URL = "https://openapi.programming-hero.com/api/bazardor/products";

function formatPrice(value: number | string | undefined) {
  if (value === undefined || value === null || value === "") {
    return "—";
  }

  const number = Number(value);

  return Number.isFinite(number)
    ? new Intl.NumberFormat("bn-BD").format(number)
    : String(value);
}

async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 },
    });

    if (!response.ok) return [];

    const result = await response.json();

    const products = Array.isArray(result)
      ? result
      : (result.data?.products ?? result.data ?? result.products ?? []);

    return Array.isArray(products) ? products : [];
  } catch (error) {
    console.error("Products fetch error:", error);
    return [];
  }
}

export default async function PriceTicker() {
  const products = await getProducts();

  if (!products.length) return null;

  return (
    <section className="h-10 w-full overflow-hidden border-y  border-x-0 border-[#e8eee9] ">
      <Marquee
        direction="left"
        speed={150}
        pauseOnHover
        gradient={false}
        autoFill
        className="h-full"
      >
        {products.map((product, index) => {
          const name =
            product.nameBn || product.name || product.title || "পণ্য";

          const price =
            product.currentPrice ?? product.price ?? product.averagePrice;

          const unit = product.unitBn || product.unit || "কেজি";

          const change =
            product.changePercent ??
            product.priceChangePercent ??
            product.priceChange ??
            product.change;

          const changeValue =
            change === undefined || change === null || change === ""
              ? null
              : Number(change);

          const validChange =
            changeValue !== null && Number.isFinite(changeValue);

          const isUp = validChange && changeValue > 0;
          const isDown = validChange && changeValue < 0;

          return (
            <div
              key={product.id ?? index}
              className="flex h-ful shrink-0 items-center gap-2 border-r border-[#e8eee9] px-5 "
            >
              <span className="text-[15px]">
                {product.emoji || product.icon || "🛒"}
              </span>

              <span className="whitespace-nowrap text-[15px] font-medium text-[#303a34]">
                {name}
              </span>

              <span className="whitespace-nowrap text-[14px] font-medium text-[#424b45]">
                {formatPrice(price)} টাকা/{unit}
              </span>

              <span
                className={`whitespace-nowrap text-[13px] font-semibold ${
                  isUp
                    ? "text-[#d74747]"
                    : isDown
                      ? "text-[#159653]"
                      : "text-gray-400"
                }`}
              >
                {!validChange
                  ? "—"
                  : `${isUp ? "▲" : isDown ? "▼" : "—"} ${formatPrice(Math.abs(changeValue))}%`}
              </span>
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
