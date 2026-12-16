"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  UserRound,
  LogOut,
  LoaderCircle,
  ChevronDown,
  ShoppingCart,
} from "lucide-react";

import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import TodayDate from "@/components/shared/TodayDate";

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
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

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

  // Close profile dropdown on outside click
  useEffect(() => {
    if (!profileMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!profileMenuRef.current?.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [profileMenuOpen]);

  // Logout
  const handleLogout = async () => {
    setLoggingOut(true);
    setProfileMenuOpen(false);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout Error:", error);
        toast.error(error.message || "সাইন আউট করা যায়নি।");
        return;
      }

      toast.success("সাইন আউট সফল হয়েছে।");
      setMobileMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("সাইন আউট করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoggingOut(false);
    }
  };

  // Close menu on navigation
  const handleNavigation = () => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  };

  // Active Category
  const isCategoryActive = (slug: string) => {
    return pathname === `/category/${slug}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b-0 bg-white">
      {/* Main Navbar */}
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo + Today's Bangla Date */}
          <Link
            href="/"
            onClick={handleNavigation}
            className="flex shrink-0 items-center gap-2"
          >
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0a9b50] text-white"
            >
              <ShoppingCart size={22} strokeWidth={2.25} />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold leading-tight tracking-tight text-[#202c26] sm:text-2xl">
                বাজার দর
              </span>

              <TodayDate className="mt-0.5 text-[11px] font-medium text-[#78847c] sm:text-xs" />
            </div>
          </Link>

          {/* Desktop Authentication */}
          <div className="hidden items-center gap-3 md:flex">
            {isPending ? (
              <div aria-hidden="true" className="flex items-center gap-2">
                <div className="h-9 w-9 animate-pulse rounded-full bg-[#eef3ef]" />
                <div className="h-4 w-20 animate-pulse rounded bg-[#eef3ef]" />
              </div>
            ) : session?.user ? (
              <div ref={profileMenuRef} className="relative">
                {/* Profile Dropdown Trigger */}
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                  aria-label="Profile menu"
                  className="flex items-center gap-2 rounded-lg px-2 py-2 transition hover:bg-gray-50"
                >
                  {/* User Avatar */}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#078b47] text-sm font-semibold text-white">
                    {session.user.name?.charAt(0).toLowerCase() || "u"}
                  </span>

                  {/* User Name */}
                  <span className="max-w-[120px] truncate text-sm font-medium text-[#26332b]">
                    {session.user.name || "ব্যবহারকারী"}
                  </span>

                  {/* Dropdown Icon */}
                  <ChevronDown
                    size={15}
                    className={`text-gray-500 transition-transform ${
                      profileMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Profile Dropdown */}
                {profileMenuOpen && (
                  <div className="absolute right-0 top-full z-[100] mt-2 w-64 overflow-hidden rounded-2xl border border-[#e5ebe6] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.10)]">
                    {/* User Information */}
                    <div className="border-b border-[#edf1ed] px-5 py-4">
                      <p className="truncate text-sm font-semibold text-[#26332b]">
                        {session.user.name || "ব্যবহারকারী"}
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-400">
                        {session.user.email}
                      </p>
                    </div>

                    {/* My Profile */}
                    <Link
                      href="/profile"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-sm font-medium text-[#26332b] transition hover:bg-[#f1f6f2]"
                    >
                      <UserRound size={17} className="text-[#078b47]" />
                      আমার প্রোফাইল
                    </Link>

                    {/* Sign Out */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="flex w-full items-center gap-3 border-t border-[#edf1ed] px-5 py-3 text-sm font-medium text-[#dc4b4b] transition hover:bg-red-50 disabled:opacity-60"
                    >
                      <LogOut size={17} />
                      {loggingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Sign In */}
                <Link
                  href="/signin"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-[#26332b] transition hover:bg-[#f1f6f2]"
                >
                  সাইন ইন
                </Link>

                {/* Sign Up */}
                <Link
                  href="/signup"
                  className="rounded-lg bg-[#078b47] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
                >
                  সাইন আপ
                </Link>
              </>
            )}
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
        <nav
          aria-label="পণ্য ক্যাটাগরি"
          className="mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-4 py-2"
        >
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
                onClick={handleNavigation}
                aria-current={
                  isCategoryActive(category.slug) ? "page" : undefined
                }
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isCategoryActive(category.slug)
                    ? "bg-[#078b47] text-white shadow-sm"
                    : "text-[#46534a] hover:bg-[#f1f6f2] hover:text-[#078b47]"
                }`}
              >
                <span aria-hidden="true">{category.icon}</span>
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
              <div className="mb-5">
                {session?.user ? (
                  <div className="space-y-3">
                    {/* Mobile User Info */}
                    <div className="flex items-center gap-3 rounded-xl bg-[#f1f6f2] p-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#078b47] text-sm font-semibold text-white">
                        {session.user.name?.charAt(0).toLowerCase() || "u"}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#26332b]">
                          {session.user.name || "ব্যবহারকারী"}
                        </p>

                        <p className="truncate text-xs text-gray-500">
                          {session.user.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href="/profile"
                        onClick={handleNavigation}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#e2e8e3] py-2.5 text-sm font-medium text-[#26332b]"
                      >
                        <UserRound size={16} />
                        প্রোফাইল
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#078b47] py-2.5 text-sm font-medium text-white disabled:opacity-60"
                      >
                        <LogOut size={16} />
                        {loggingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      href="/signin"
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
                  </div>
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
