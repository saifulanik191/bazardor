"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRound, LogOut, LoaderCircle, Pencil } from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [loggingOut, setLoggingOut] = useState(false);

  // Logout
  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout Error:", error);
        toast.error(error.message || "সাইন আউট করা যায়নি।");
        return;
      }

      toast.success("সাইন আউট সফল হয়েছে।");
      router.push("/signin");
      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("সাইন আউট করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoggingOut(false);
    }
  };

  // Loading State
  if (isPending) {
    return (
      <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#f0f5f1]">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin" />
          প্রোফাইল লোড হচ্ছে...
        </div>
      </main>
    );
  }

  // Not Logged In
  if (!session?.user) {
    return (
      <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#f0f5f1] px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#e0e8e1] bg-white p-8 text-center shadow-sm">
          <UserRound className="mx-auto mb-3 text-[#078b47]" size={40} />

          <h2 className="text-xl font-bold text-[#202c26]">লগইন করা নেই</h2>

          <p className="mt-2 text-sm text-gray-500">
            আপনার প্রোফাইল দেখতে প্রথমে সাইন ইন করুন।
          </p>

          <Link
            href="/signin"
            className="mt-5 inline-flex rounded-lg bg-[#078b47] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#06783e]"
          >
            সাইন ইন করুন
          </Link>
        </div>
      </main>
    );
  }

  const userName = session.user.name || "ব্যবহারকারী";

  return (
    <main className="flex-1 bg-[#f0f5f1] py-8 sm:py-10">
      <div className="mx-auto w-full max-w-6xl px-4">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-[#202c26] sm:text-4xl">
            আমার প্রোফাইল
          </h1>

          <p className="mt-1 text-sm text-[#78847c] sm:text-base">
            আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন ও হালনাগাদ করুন।
          </p>
        </div>

        {/* User Information Card */}
        <div className="mb-6 flex flex-col gap-5 rounded-2xl border border-[#e0e8e1] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-7">
          {/* User Details */}
          <div className="flex min-w-0 items-center gap-4">
            {/* Avatar */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#078b47] text-xl font-bold uppercase text-white">
              {userName.charAt(0)}
            </div>

            {/* Name and Email */}
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-[#202c26] sm:text-xl">
                {userName}
              </h2>

              <p className="mt-1 truncate text-sm text-[#78847c] sm:text-base">
                {session.user.email}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
            {/* Update Information */}
            <Link
              href="/profile/update"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#078b47] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06783e]"
            >
              <Pencil size={17} />
              তথ্য হালনাগাদ করুন
            </Link>

            {/* Logout Button */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#dc5555] px-4 py-2.5 text-sm font-semibold text-[#dc5555] transition hover:bg-red-50 disabled:opacity-60"
            >
              {loggingOut ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <LogOut size={17} />
              )}

              {loggingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
            </button>
          </div>
        </div>

        {/* Account Info */}
        <div className="rounded-2xl border border-[#e0e8e1] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-[#202c26]">
            অ্যাকাউন্টের তথ্য
          </h2>

          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#edf1ed] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#78847c]">নাম</dt>
              <dd className="mt-1 truncate text-sm font-semibold text-[#26332b]">
                {userName}
              </dd>
            </div>

            <div className="rounded-xl border border-[#edf1ed] bg-[#fafcfa] px-4 py-3">
              <dt className="text-xs font-medium text-[#78847c]">ইমেইল</dt>
              <dd className="mt-1 truncate text-sm font-semibold text-[#26332b]">
                {session.user.email}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </main>
  );
}
