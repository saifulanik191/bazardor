import { Suspense } from "react";

import CategoryProducts, {
  CategorySkeleton,
} from "@/components/category/CategoryProducts";

// The shared Navbar reads `usePathname()` in the root layout, so this dynamic
// route is allowed to block navigation while the category shell resolves.
export const instant = false;

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <CategoryProducts key={slug} slug={slug} />;
}

export default function CategoryPage({
  params,
}: PageProps<"/category/[slug]">) {
  return (
    <main className="flex-1 bg-[#f7faf8]">
      <Suspense fallback={<CategorySkeleton />}>
        <CategoryContent params={params} />
      </Suspense>
    </main>
  );
}
