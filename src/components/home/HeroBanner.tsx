import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  const today = new Intl.DateTimeFormat("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date());

  return (
    <section className="bg-[#f0f6f2] px-4  sm:px-6 lg:px-8">
      <div className="mx-auto py-10 max-w-7xl">
        <div className="grid min-h-[390px] grid-cols-1 items-center gap-6 overflow-hidden rounded-[24px] border border-[#e2e9e4] bg-[#fcfdfb] px-5 py-8 sm:px-8 sm:py-10 md:grid-cols-2 md:px-10 lg:px-14">
          {/* Left Content */}
          <div className="order-1 flex flex-col items-start">
            {/* Dynamic Date */}
            <div className="mb-4 rounded-full bg-[#e4f3e9] px-3 py-1.5 text-sm font-semibold text-[#078b47]">
              {today}
            </div>

            {/* Heading */}
            <h1 className="max-w-[540px] text-start text-[32px] font-extrabold leading-[1.4] tracking-tight text-[#202a23] sm:text-4xl lg:text-[42px]">
              আজকের বাজারের দাম এক নজরে
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-[580px] text-start text-[15px] leading-[1.8] text-[#647068] sm:text-base">
              চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক
              বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
            </p>

            {/* Button */}
            <Link
              href="#products"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#066f3a] hover:shadow-md"
            >
              সব পণ্য দেখুন
            </Link>
          </div>

          {/* Right Image */}
          <div className="order-2 flex h-[230px] items-center justify-center md:h-full md:min-h-[280px]">
            <div className="relative h-full w-full max-w-[390px]">
              <Image
                height={400}
                width={600}
                src="/images/bazar-hero.png"
                alt="বাজারের পণ্যের ঝুড়ি"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
