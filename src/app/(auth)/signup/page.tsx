"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<
    "google" | "github" | null
  >(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Email Signup
  const handleEmailSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password.length < 8) {
      const message = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।";
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    if (password !== confirmPassword) {
      const message = "পাসওয়ার্ড দুটি মিলছে না!";
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        const message = error.message || "অ্যাকাউন্ট তৈরি করা যায়নি!";
        setErrorMessage(message);
        toast.error(message);
        return;
      }

      if (data?.user) {
        toast.success("অ্যাকাউন্ট তৈরি হয়েছে! এখন সাইন ইন করুন।");
        router.push("/signin");
      }
    } catch (error) {
      console.error("Signup error:", error);
      const message = "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Google & Github Signup
  const handleSocialSignup = async (provider: "google" | "github") => {
    setSocialLoading(provider);
    setErrorMessage("");

    try {
      const { error } = await authClient.signIn.social({
        provider,
        callbackURL: "/?login=success",
      });

      if (error) {
        const message = error.message || "Social signup failed!";
        setErrorMessage(message);
        toast.error(message);
        setSocialLoading(null);
      }
    } catch (error) {
      console.error("Social signup error:", error);
      const message = "কিছু একটা সমস্যা হয়েছে!";
      setErrorMessage(message);
      toast.error(message);
      setSocialLoading(null);
    }
  };

  return (
    <main className="flex-1 bg-[#f1f6f2] px-4 py-10 flex flex-col items-center justify-center">
      {/* Heading */}
      <div className="text-center mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202c26] mb-2">
          অ্যাকাউন্ট তৈরি করুন
        </h1>

        <p className="text-sm sm:text-base text-[#78847c]">
          বিনা ঝামেলায় সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      {/* Signup Card */}
      <div className="w-full max-w-[416px] rounded-2xl border border-[#dce5de] bg-white/80 p-6 sm:p-7 shadow-sm">
        <form onSubmit={handleEmailSignUp}>
          {/* Name */}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[#26332b] mb-2"
            >
              নাম
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="যেমন: রহিম উদ্দিন"
              required
              autoComplete="name"
              className="w-full h-10 rounded-lg border border-[#cbd4cd] px-3 text-sm text-[#26332b] outline-none transition focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/10"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#26332b] mb-2"
            >
              ইমেইল
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
              className="w-full h-10 rounded-lg border border-[#cbd4cd] px-3 text-sm text-[#26332b] outline-none transition focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/10"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#26332b] mb-2"
            >
              পাসওয়ার্ড
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="কমপক্ষে ৮ অক্ষর"
              minLength={8}
              required
              autoComplete="new-password"
              className="w-full h-10 rounded-lg border border-[#cbd4cd] px-3 text-sm text-[#26332b] outline-none transition focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/10"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-5">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-[#26332b] mb-2"
            >
              পাসওয়ার্ড নিশ্চিত করুন
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="আবার লিখুন"
              minLength={8}
              required
              autoComplete="new-password"
              className="w-full h-10 rounded-lg border border-[#cbd4cd] px-3 text-sm text-[#26332b] outline-none transition focus:border-[#078b47] focus:ring-2 focus:ring-[#078b47]/10"
            />
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div
              role="alert"
              className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
            >
              {errorMessage}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !!socialLoading}
            className="w-full h-10 rounded-lg bg-[#078b47] text-white text-sm font-semibold shadow-sm transition hover:bg-[#06783e] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "অ্যাকাউন্ট তৈরি হচ্ছে..." : "অ্যাকাউন্ট তৈরি করুন"}
          </button>
        </form>

        {/* Separator */}
        <div className="flex items-center gap-4 my-5">
          <div className="h-px flex-1 bg-[#dce3dd]" />
          <span className="text-sm text-[#68736b]">অথবা</span>
          <div className="h-px flex-1 bg-[#dce3dd]" />
        </div>

        {/* Social Signup */}
        <div className="grid grid-cols-2 gap-2">
          {/* Google */}
          <button
            type="button"
            onClick={() => handleSocialSignup("google")}
            disabled={loading || !!socialLoading}
            className="h-10 flex items-center justify-center gap-2 rounded-lg border border-[#26332b] hover:bg-[#f3f6f3] transition disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.75 3.27-8.1Z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.29-2.65l-3.57-2.77c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.28-1.93-6.15-4.53H2.17v2.84A11 11 0 0 0 12 23Z"
              />
              <path
                fill="#FBBC05"
                d="M5.85 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.17a11 11 0 0 0 0 9.9l3.68-2.84Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.36c1.62 0 3.06.56 4.21 1.64l3.16-3.16A10.6 10.6 0 0 0 12 0 11 11 0 0 0 2.17 7.05l3.68 2.84C6.72 7.29 9.14 4.36 12 4.36Z"
              />
            </svg>

            <span className="text-xs sm:text-sm font-medium">
              {socialLoading === "google" ? "অপেক্ষা করুন..." : "Google দিয়ে"}
            </span>
          </button>

          {/* Github */}
          <button
            type="button"
            onClick={() => handleSocialSignup("github")}
            disabled={loading || !!socialLoading}
            className="h-10 flex items-center justify-center gap-2 rounded-lg border border-[#26332b] hover:bg-[#f3f6f3] transition disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current">
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
            </svg>

            <span className="text-xs sm:text-sm font-medium">
              {socialLoading === "github" ? "অপেক্ষা করুন..." : "GitHub দিয়ে"}
            </span>
          </button>
        </div>

        {/* Login Link */}
        <p className="mt-5 text-center text-sm text-[#68736b]">
          অ্যাকাউন্ট আছে?{" "}
          <Link
            href="/signin"
            className="font-medium text-[#078b47] underline underline-offset-2 hover:text-[#056b37]"
          >
            সাইন ইন করুন
          </Link>
        </p>
      </div>

      {/* Back to Home */}
      <Link
        href="/"
        className="mt-7 text-sm text-[#68736b] underline underline-offset-2 hover:text-[#078b47] transition"
      >
        ← হোম পেজে ফিরে যান
      </Link>
    </main>
  );
}
