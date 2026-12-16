import type { Metadata } from "next";
import { Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/NavBar";
import PriceTicker from "@/components/shared/PriceTicker";
import Footer from "@/components/shared/Footer";
import Toaster from "@/components/shared/Toaster";
import AuthToast from "@/components/shared/AuthToast";

const NotoSerifBengali = Noto_Serif_Bengali({
  subsets: ["latin", "bengali"],
});

export const metadata: Metadata = {
  title: "বাজার দর | BazarDor — আজকের বাজার দর এক নজরে",
  description:
    "চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার আজকের বাজার দর, বাজারভিত্তিক দাম এবং দামের পরিবর্তন এক জায়গায়।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${NotoSerifBengali.className} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#202c26]">
        <Navbar />
        <PriceTicker />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <Toaster />
        <AuthToast />
      </body>
    </html>
  );
}
