"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LoaderCircle, UserRound } from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

function UpdateProfileForm({
  initialName,
  onUpdated,
}: {
  initialName: string;
  onUpdated: () => Promise<void>;
}) {
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleUpdateName = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      const message = "আপনার নাম লিখুন।";
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    if (trimmedName === initialName) {
      const message = "নতুন কোনো নাম লিখুন।";
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const { error } = await authClient.updateUser({
        name: trimmedName,
      });

      if (error) {
        const message = error.message || "নাম আপডেট করা যায়নি।";
        setErrorMessage(message);
        toast.error(message);
        return;
      }

      toast.success("আপনার নাম সফলভাবে আপডেট হয়েছে!");
      await onUpdated();
    } catch (error) {
      console.error("Profile Update Error:", error);
      const message = "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleUpdateName}>
      <label
        htmlFor="profile-name"
        className="mb-2 block text-base font-medium text-[#26332b]"
      >
        নাম
      </label>

      <input
        id="profile-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="আপনার নাম লিখুন"
        maxLength={100}
        required
        autoComplete="name"
        className="w-full rounded-lg border border-[#cfd8d0] bg-[#fcfdfc] px-3 py-2.5 text-sm text-[#26332b] outline-none transition placeholder:text-gray-400 focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/10"
      />

      {errorMessage && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-500">
          {errorMessage}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#078b47] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#06783e] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <LoaderCircle size={17} className="animate-spin" />}
          {loading ? "আপডেট হচ্ছে..." : "তথ্য হালনাগাদ করুন"}
        </button>

        <Link
          href="/profile"
          className="flex items-center justify-center rounded-lg border border-[#dce5de] px-5 py-3 text-sm font-semibold text-[#46534a] transition hover:bg-[#f1f6f2]"
        >
          বাতিল করুন
        </Link>
      </div>
    </form>
  );
}

export default function UpdateProfilePage() {
  const router = useRouter();
  const { data: session, isPending, refetch } = authClient.useSession();

  const handleUpdated = async () => {
    await refetch();
    router.push("/profile");
    router.refresh();
  };

  if (isPending) {
    return (
      <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#f0f5f1]">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin" />
          লোড হচ্ছে...
        </div>
      </main>
    );
  }

  if (!session?.user) {
    return (
      <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#f0f5f1] px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#e0e8e1] bg-white p-8 text-center shadow-sm">
          <UserRound className="mx-auto mb-3 text-[#078b47]" size={40} />

          <h2 className="text-xl font-bold text-[#202c26]">লগইন করা নেই</h2>

          <p className="mt-2 text-sm text-gray-500">
            তথ্য হালনাগাদ করতে প্রথমে সাইন ইন করুন।
          </p>

          <Link
            href="/signin?callbackURL=%2Fprofile%2Fupdate"
            className="mt-5 inline-flex rounded-lg bg-[#078b47] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#06783e]"
          >
            সাইন ইন করুন
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-[#f0f5f1] py-8 sm:py-10">
      <div className="mx-auto w-full max-w-2xl px-4">
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#46534a] transition hover:text-[#078b47]"
        >
          <ArrowLeft size={16} />
          প্রোফাইলে ফিরে যান
        </Link>

        <div className="mt-4 rounded-2xl border border-[#e0e8e1] bg-white p-5 shadow-sm sm:p-7">
          <h1 className="text-2xl font-bold text-[#202c26] sm:text-3xl">
            তথ্য হালনাগাদ করুন
          </h1>

          <p className="mb-6 mt-2 text-sm text-[#78847c] sm:text-base">
            আপনার নাম পরিবর্তন করে সংরক্ষণ করুন।
          </p>

          <UpdateProfileForm
            key={session.user.id}
            initialName={session.user.name ?? ""}
            onUpdated={handleUpdated}
          />
        </div>
      </div>
    </main>
  );
}
