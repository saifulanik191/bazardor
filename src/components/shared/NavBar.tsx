"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  UserRound,
  LogOut,
  ShoppingBasket,
  LoaderCircle,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

// Category Type
interface Category {
  id: string;
  slug: string;
  nameBn: string;
  icon: string;
}

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Better Auth Session
  const { data: session, isPending } = authClient.useSession();

  // Fetch Categories
  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        setCategoriesError(false);

        const response = await fetch(
          "https://openapi.programming-hero.com/api/bazardor/categories",
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const data: unknown = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid category response");
        }

        setCategories(data as Category[]);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Category API Error:", error);
        setCategoriesError(true);
      } finally {
        if (!controller.signal.aborted) {
          setCategoriesLoading(false);
        }
      }
    };

    fetchCategories();

    return () => controller.abort();
  }, []);

  // Logout
  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout Error:", error);
        return;
      }

      setMobileMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  // Close menu on navigation
  const handleNavigation = () => {
    setMobileMenuOpen(false);
  };

  // Active Category
  const isCategoryActive = (slug: string) => {
    return pathname === `/category/${slug}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-0 ">
      {/* Main Navbar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}

          {/* Dynamic Date */}
          {(() => {
            const today = new Intl.DateTimeFormat("bn-BD", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Asia/Dhaka",
            }).format(new Date());

            return (
              <Link
                href="/"
                onClick={handleNavigation}
                className="flex shrink-0 items-center gap-2"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#078b47] text-white">
                  <ShoppingBasket size={24} />
                </div>

                <div className="flex flex-col">
                  <span className="text-2xl font-bold leading-tight tracking-tight text-[#202c26]">
                    Bazardor
                  </span>

                  <span className="mt-0.5 text-[11px] font-medium text-[#78847c] sm:text-xs">
                    {today}
                  </span>
                </div>
              </Link>
            );
          })()}

          {/* Desktop Authentication */}
          <div className="hidden items-center gap-3 md:flex">
            {!isPending && session?.user ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 rounded-lg border border-[#e2e8e3] px-4 py-2 text-sm font-medium text-[#26332b] transition hover:bg-[#f1f6f2]"
                >
                  <UserRound size={17} />
                  প্রোফাইল
                </Link>

                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-2 rounded-lg bg-[#078b47] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#06783e] disabled:opacity-60"
                >
                  <LogOut size={16} />
                  {loggingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
                </button>
              </>
            ) : !isPending ? (
              <>
                <Link
                  href="/signin"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-[#26332b] transition hover:bg-[#f1f6f2]"
                >
                  সাইন ইন
                </Link>

                <Link
                  href="/signup"
                  className="rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
                >
                  সাইন আপ
                </Link>
              </>
            ) : null}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e8e3] text-[#26332b] md:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Desktop Category Navigation */}
      <div className="hidden border-t border-[#edf1ed] md:block">
        <nav className=" flex max-w-7xl container mx-auto pl-5.5  gap-1 overflow-x-auto  py-2.5 lg:gap-3">
          {categoriesLoading ? (
            <div className="flex items-center gap-2 py-2 text-sm text-gray-500">
              <LoaderCircle size={16} className="animate-spin" />
              ক্যাটাগরি লোড হচ্ছে...
            </div>
          ) : categoriesError ? (
            <p className="py-2 text-sm text-red-500">
              ক্যাটাগরি লোড করা যায়নি।
            </p>
          ) : (
            categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isCategoryActive(category.slug)
                    ? "bg-[#e8f5ec] text-[#078b47]"
                    : "text-[#46534a] hover:bg-[#f1f6f2] hover:text-[#078b47]"
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.nameBn}</span>
              </Link>
            ))
          )}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#edf1ed] bg-white md:hidden">
          <div className="px-4 py-4">
            {/* Mobile Authentication */}
            {!isPending && (
              <div className="mb-5 flex gap-2">
                {session?.user ? (
                  <>
                    <Link
                      href="/profile"
                      onClick={handleNavigation}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#e2e8e3] py-2.5 text-sm font-medium text-[#26332b]"
                    >
                      <UserRound size={16} />
                      প্রোফাইল
                    </Link>

                    <button
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#078b47] py-2.5 text-sm font-medium text-white"
                    >
                      <LogOut size={16} />
                      {loggingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={handleNavigation}
                      className="flex-1 rounded-lg border border-[#078b47] py-2.5 text-center text-sm font-medium text-[#078b47]"
                    >
                      সাইন ইন
                    </Link>

                    <Link
                      href="/signup"
                      onClick={handleNavigation}
                      className="flex-1 rounded-lg bg-[#078b47] py-2.5 text-center text-sm font-medium text-white"
                    >
                      সাইন আপ
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Mobile Categories */}
            <h3 className="mb-3 text-sm font-semibold text-[#26332b]">
              সকল ক্যাটাগরি
            </h3>

            {categoriesLoading ? (
              <div className="flex items-center gap-2 py-4 text-sm text-gray-500">
                <LoaderCircle size={16} className="animate-spin" />
                ক্যাটাগরি লোড হচ্ছে...
              </div>
            ) : categoriesError ? (
              <p className="py-3 text-sm text-red-500">
                ক্যাটাগরি লোড করা যায়নি।
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/category/${category.slug}`}
                    onClick={handleNavigation}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-3 text-sm font-medium transition ${
                      isCategoryActive(category.slug)
                        ? "border-[#078b47] bg-[#e8f5ec] text-[#078b47]"
                        : "border-[#edf1ed] text-[#46534a] hover:bg-[#f1f6f2]"
                    }`}
                  >
                    <span className="text-lg">{category.icon}</span>

                    <span>{category.nameBn}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
