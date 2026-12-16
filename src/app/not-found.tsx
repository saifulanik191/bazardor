import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-1 flex-col items-center justify-center bg-[#f7faf8] px-4 py-16 text-center">
      <p className="text-7xl font-extrabold leading-none text-[#078b47] sm:text-8xl">
        ৪০৪
      </p>

      <h1 className="mt-5 text-2xl font-bold text-[#202c26] sm:text-3xl">
        পেজটি খুঁজে পাওয়া যায়নি
      </h1>

      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#647068] sm:text-base">
        আপনি যে পেজটি খুঁজছেন সেটি নেই অথবা সরিয়ে ফেলা হয়েছে। নিচের বাটনে
        ক্লিক করে হোম পেজে ফিরে যান।
      </p>

      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
      >
        হোম পেজে ফিরে যান
      </Link>
    </main>
  );
}
