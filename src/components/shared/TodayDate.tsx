"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const dateFormatter = new Intl.DateTimeFormat("bn-BD", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

/**
 * Renders today's date in Bangla (Asia/Dhaka).
 * The server snapshot is a placeholder, so prerendering never depends on the
 * current time and hydration stays consistent.
 */
export default function TodayDate({
  className,
  fallback = "\u00A0",
}: {
  className?: string;
  fallback?: string;
}) {
  const today = useSyncExternalStore(
    subscribe,
    () => dateFormatter.format(new Date()),
    () => fallback,
  );

  return (
    <span className={className} suppressHydrationWarning>
      {today || fallback}
    </span>
  );
}
