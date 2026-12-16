"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRound, LogOut, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

interface ProfileFormProps {
  initialName: string;
}

function ProfileForm({ initialName }: ProfileFormProps) {
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleUpdateName = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      const message = "আপনার নাম লিখুন।";
      setErrorMessage(message);
      setSuccessMessage("");
      toast.error(message);
      return;
    }

    if (trimmedName === initialName) {
      const message = "নতুন কোনো নাম লিখুন।";
      setErrorMessage(message);
      setSuccessMessage("");
      toast.error(message);
      return;
    }

    setLoading(true);
    setSuccessMessage("");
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

      const message = "আপনার নাম সফলভাবে আপডেট হয়েছে!";
      setSuccessMessage(message);
      toast.success(message);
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
    <div className="rounded-2xl border border-[#e0e8e1] bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-4 text-xl font-bold text-[#202c26]">
        নাম হালনাগাদ করুন
      </h2>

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
          className="w-full rounded-lg border border-[#cfd8d0] bg-[#fcfdfc] px-3 py-2.5 text-sm text-[#26332b] outline-none transition placeholder:text-gray-400 focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/10"
        />

        {successMessage && (
          <p className="mt-3 text-sm font-medium text-green-600">
            {successMessage}
          </p>
        )}

        {errorMessage && (
          <p className="mt-3 text-sm font-medium text-red-500">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="mt-4 flex items-center gap-2 rounded-lg bg-[#078b47] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#06783e] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <LoaderCircle size={17} className="animate-spin" />}
          {loading ? "আপডেট হচ্ছে..." : "নাম হালনাগাদ করুন"}
        </button>
      </form>
    </div>
  );
}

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
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f0f5f1]">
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
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f0f5f1] px-4">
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
    <main className="min-h-screen bg-[#f0f5f1] py-8 sm:py-10">
      <div className="mx-auto w-full max-w-6xl px-4">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-[#202c26] sm:text-4xl">
            আমার প্রোফাইল
          </h1>

          <p className="mt-1 text-sm text-[#78847c] sm:text-base">
            আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
          </p>
        </div>

        {/* User Information Card */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#e0e8e1] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-7">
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

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#dc5555] px-4 py-2.5 text-sm font-semibold text-[#dc5555] transition hover:bg-red-50 disabled:opacity-60"
          >
            {loggingOut ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <LogOut size={17} />
            )}

            {loggingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
          </button>
        </div>

        {/* Update Profile Form */}
        <ProfileForm
          key={session.user.id}
          initialName={session.user.name || ""}
        />
      </div>
    </main>
  );
}
