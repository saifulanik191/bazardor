"use client";

import { useEffect, useState } from "react";

/**
 * Renders today's date in Bangla (Asia/Dhaka).
 * Computed after mount so prerendering never depends on the current time.
 */
export default function TodayDate({
  className,
  fallback = "\u00A0",
}: {
  className?: string;
  fallback?: string;
}) {
  const [today, setToday] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("bn-BD", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Dhaka",
    });

    setToday(formatter.format(new Date()));
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {today || fallback}
    </span>
  );
}
