"use client";

import { Toaster as HotToaster } from "react-hot-toast";

export default function Toaster() {
  return (
    <HotToaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: {
          borderRadius: "12px",
          background: "#202c26",
          color: "#ffffff",
          fontSize: "14px",
        },
        success: {
          iconTheme: { primary: "#078b47", secondary: "#ffffff" },
        },
        error: {
          iconTheme: { primary: "#d74747", secondary: "#ffffff" },
        },
      }}
    />
  );
}
