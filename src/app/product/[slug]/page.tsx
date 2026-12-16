import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import ProductDetails, {
  ProductDetailsSkeleton,
} from "@/components/product/ProductDetails";
import { auth } from "@/lib/auth";

// The shared Navbar reads `usePathname()` in the root layout, so this dynamic
// route is allowed to block navigation while the product shell resolves.
export const instant = false;

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(
      `/signin?reason=protected&callbackURL=${encodeURIComponent(
        `/product/${slug}`,
      )}`,
    );
  }

  return <ProductDetails key={slug} slug={slug} />;
}

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <main className="flex-1 bg-[#f7faf8]">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}
