"use client";

import { useEffect, useRef } from "react";
import toast from "react-hot-toast";

/**
 * Shows a success toast after an OAuth (Google/GitHub) sign-in redirects back
 * to the app with `?login=success`, then removes that marker from the URL.
 */
export default function AuthToast() {
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current) return;

    const params = new URLSearchParams(window.location.search);

    if (params.get("login") !== "success") return;

    shown.current = true;
    toast.success("সাইন ইন সফল হয়েছে!");

    params.delete("login");
    const query = params.toString();
    const { pathname, hash } = window.location;

    window.history.replaceState(
      null,
      "",
      `${pathname}${query ? `?${query}` : ""}${hash}`,
    );
  }, []);

  return null;
}
