import HeroBanner from "@/components/home/HeroBanner";
import HomeProducts from "@/components/home/HomeProducts";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <HeroBanner />
      <HomeProducts />
    </main>
  );
}
